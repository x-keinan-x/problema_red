
import os
import sys

if os.getenv('MATPLOTLIB_BACKEND') == 'Agg':
    import matplotlib
    matplotlib.use('Agg')
elif not os.getenv('DISPLAY') and sys.platform != 'win32':
    import matplotlib
    matplotlib.use('Agg')

import math
import pandas as pd
from datetime import datetime, timedelta, date
import matplotlib.pyplot as plt
import numpy as np


from utils import (
    TOLERANCE,
    expandir_demanda_semanal,
    _filtrar_lotes_para_dia_consumo,
    _determinar_tamano_bloque_asignacion,
    _verificar_regla_50_porciento_y_disponibilidad_bloque,
    _calcular_cantidades_finales_asignacion,
    _actualizar_inventario_lote_trabajo,
    guardar_grafico,
    cargar_demand_daily_desde_db,
    crear_mapeo_y_demanda_categorias_desde_db,
    procesar_units_demand,
    cargar_inventario_center_desde_db,
    get_db_credentials_from_env,
)


def ejecutar_flujo_rdt(inventario_rdt_completo, distancia_max_usuario, df_center_description_full,
                        fecha_actual_dt, omitted_log_consolidado_ref, db_credentials, ruta_queries,
                        tipo):
    """
    Ejecuta la lógica para el Flujo de Retiro Directo en Tiendas (RDT).
    Esta versión recibe el inventario RDT como un parámetro procesado.
    """
    print(f"\n--- INICIO FLUJO RETIRO DIRECTO EN TIENDAS (RDT) ---")
    print(f"Distancia de búsqueda ingresada: {distancia_max_usuario} km")
    
    df_rdt_temp = pd.DataFrame(inventario_rdt_completo)
    if 'Correlativo' not in df_rdt_temp.columns:
        print("Error Crítico: Falta la columna 'Correlativo' en los datos de RDT. No se puede continuar.")
        return
        
    cajas_rdt_agrupadas = df_rdt_temp.groupby('Correlativo')
    print(f"  Cajas RDT (agrupadas por 'Correlativo') encontradas: {len(cajas_rdt_agrupadas)}")
    if cajas_rdt_agrupadas.ngroups == 0: 
        print("No se formaron cajas RDT para procesar. Finalizando flujo RDT.")
        return

    # 2. Filtrar Centros
    print(f"Paso 2: Filtrando centros según distancia ({distancia_max_usuario} km) y criterios RDT...")
    centros_rdt_validos = []
    for index, row_centro in df_center_description_full.iterrows():
        if row_centro.get("Canasta") == 1 or row_centro.get("Despensa Social") == 1:
            continue
        distancia_centro_val = row_centro.get("Distancia")
        if pd.isna(distancia_centro_val):
            continue
        try:
            distancia_centro_num = float(distancia_centro_val)
            if distancia_centro_num <= 0: 
                continue
            if distancia_centro_num <= float(distancia_max_usuario):
                info_c = row_centro.to_dict()
                info_c['Prioridad'] = float(info_c.get("Prioridad", float('inf'))) 
                
                # --- LÓGICA DE SELLOS CORREGIDA ---
                sellos_raw = row_centro.get("Sellos")
                if pd.isna(sellos_raw) or str(sellos_raw).strip() == '':
                    info_c['Sellos'] = []
                else:
                    info_c['Sellos'] = [s.strip().upper() for s in str(sellos_raw).split(',') if s.strip()]
                
                centros_rdt_validos.append(info_c)
        except ValueError:
            continue
            
    print(f"  Centros válidos para RDT encontrados: {len(centros_rdt_validos)}")
    if not centros_rdt_validos:
        print("No se encontraron centros válidos para RDT según los criterios. Finalizando flujo RDT.")
        return

    # 3. Bucle por Correlativo y luego por Centro
    print("Paso 3: Evaluación de cajas para centros...")
    if not db_credentials:
      print("Configurando conexión a PostgreSQL...")
      try:
          db_credentials = get_db_credentials_from_env()
      except ValueError as e:
          print(f"Error: {e}")
          return
    
    for correlativo_id, grupo_lotes_df in cajas_rdt_agrupadas:
        productos_caja_original = grupo_lotes_df.to_dict('records') 
        print(f"\n  Evaluando Correlativo/Caja: {correlativo_id} con {len(productos_caja_original)} producto(s)")

        for info_centro in centros_rdt_validos:
            print(f"\n    Para Centro: {info_centro['Nombre']}")
            id_centro = str(info_centro['Id centro'])

            print(f"--- INICIO CARGA DE DATOS Centro: {info_centro['Nombre']}, ID: {id_centro} ---")
            print("Cargando Demand Daily...")
            df_demand_daily = cargar_demand_daily_desde_db(db_credentials, ruta_queries, center_id=id_centro, tipo=tipo)
            if df_demand_daily.empty:
                print("Advertencia: No se encontraron datos de demanda diaria.")
            
            print("Procesando demanda y mapeo de categorías...")
            demanda_porciones_data, id_a_categoria_map = crear_mapeo_y_demanda_categorias_desde_db(df_demand_daily)
            if not demanda_porciones_data or not id_a_categoria_map:
                print("Error crítico: No se pudieron procesar los datos de demanda.")
                return
            
            print("Configurando UnitsDemand (valores por defecto)...")
            sku_a_porciones_equivalentes, sku_a_categoria_id_map = procesar_units_demand()
            
            print("Cargando inventarios desde BD...")
            ct_inventario_general = cargar_inventario_center_desde_db(db_credentials, ruta_queries, id_centro, sku_a_porciones_equivalentes, id_a_categoria_map, sku_a_categoria_id_map, tipo=tipo)
            print("--- FIN DE CARGA DE DATOS ---\n")

            matriz_faltantes_centro_caja = []
            asignaciones_para_grafico_rdt_centro_caja = [] 
            
            inventario_caja_para_simulacion = [p.copy() for p in productos_caja_original] 
            inventario_propio_del_centro_simulacion = [l.copy() for l in ct_inventario_general]
            
            # Paso A: Verificación de Prioridad/Sellos
            for producto_rdt_item in inventario_caja_para_simulacion: 
                log_verificacion_item = []
                lotes_check = _filtrar_lotes_para_dia_consumo(
                    [producto_rdt_item.copy()], fecha_actual_dt, info_centro.get('Prioridad'), info_centro.get('Sellos'),
                    0, log_verificacion_item, f"RDT Verif. Caja {correlativo_id} Centro {info_centro['Nombre']}"
                )
                omitted_log_consolidado_ref.extend(log_verificacion_item) 

                if not lotes_check: 
                    razon_incumplimiento = log_verificacion_item[0]["Razon Omision"] if log_verificacion_item else "Restricción de Sello/Prioridad no cumplida"
                    matriz_faltantes_centro_caja.append({
                        "SKU": producto_rdt_item.get("SKU"), "Glosa SKU": producto_rdt_item.get("Glosa SKU"),
                        "Categoria": producto_rdt_item.get("Categoria"), "unidades_no_consumidas": producto_rdt_item.get("unidades_disponibles_orig"),
                        "razon": razon_incumplimiento
                    })
            
            print(f"      Simulando consumo para {len(inventario_caja_para_simulacion)} producto(s) del correlativo {correlativo_id} en centro {info_centro['Nombre']}...")
            
            # Paso B: Simulación de Consumo
            max_dias_simulacion_caja = 0
            fechas_vencimiento_caja_sim = [
                datetime.strptime(p["Fecha de vencimiento"], "%d/%m/%Y")
                for p in inventario_caja_para_simulacion
                if p.get("Fecha de vencimiento")
            ]
            if fechas_vencimiento_caja_sim:
                max_vencimiento_caja = max(fechas_vencimiento_caja_sim)
                max_dias_simulacion_caja = (max_vencimiento_caja - fecha_actual_dt).days + 1
                max_dias_simulacion_caja = max(1, max_dias_simulacion_caja) 
            
            if max_dias_simulacion_caja == 0 and inventario_caja_para_simulacion : 
                print(f"      Advertencia: Todos los productos en la caja {correlativo_id} vencen hoy o antes. La simulación de consumo podría ser limitada.")
                max_dias_simulacion_caja = 1

            for dia_sim in range(max_dias_simulacion_caja): 
                fecha_simulacion = fecha_actual_dt + timedelta(days=dia_sim)
                
                for categoria_actual_sim, data_dem_cat_sim_iter in demanda_porciones_data.items():
                    demanda_categoria_hoy = expandir_demanda_semanal(
                        data_dem_cat_sim_iter["pattern"], fecha_simulacion, 1, info_centro["Beneficiarios"]
                    )[0]
                    
                    if demanda_categoria_hoy <= TOLERANCE:
                        continue

                    lotes_pool_consumo_hoy = []
                    
                    inv_centro_cat_dia_sim = [l for l in inventario_propio_del_centro_simulacion if l.get("Categoria") == categoria_actual_sim]
                    for l_ct in inv_centro_cat_dia_sim: l_ct['source_sim'] = 'centro_stock' 
                    lotes_pool_consumo_hoy.extend(inv_centro_cat_dia_sim)

                    inv_rdt_cat_dia_sim = [p for p in inventario_caja_para_simulacion if (p.get("Categoria") + '_' + p.get("Tipo Comida")) == categoria_actual_sim]
                    for p_rdt in inv_rdt_cat_dia_sim: p_rdt['source_sim'] = 'rdt_caja' 
                    lotes_pool_consumo_hoy.extend(inv_rdt_cat_dia_sim)
                    
                    log_check_consumo_diario = []
                    lotes_validos_para_consumo_hoy = _filtrar_lotes_para_dia_consumo(
                        lotes_pool_consumo_hoy, fecha_simulacion, info_centro.get('Prioridad'), info_centro.get('Sellos'),
                        dia_sim, log_check_consumo_diario, f"RDT Consumo Día {info_centro['Nombre']}"
                    )
                    omitted_log_consolidado_ref.extend(log_check_consumo_diario)
                    
                    lotes_ordenados_para_consumo_hoy = sorted(
                        lotes_validos_para_consumo_hoy,
                        key=lambda lote: (lote.get("Fecha de vencimiento", datetime.max))
                    )

                    for lote_a_consumir in lotes_ordenados_para_consumo_hoy:
                        if demanda_categoria_hoy <= TOLERANCE: break
                        
                        tamano_bloque = _determinar_tamano_bloque_asignacion(lote_a_consumir)
                        ppu = lote_a_consumir.get("porciones_por_unidad",0)
                        unidades_disp_lote = math.floor(lote_a_consumir.get("porciones_disponibles",0)/ppu) if ppu > TOLERANCE else lote_a_consumir.get("unidades_disponibles_orig",0)

                        if _verificar_regla_50_porciento_y_disponibilidad_bloque(demanda_categoria_hoy, lote_a_consumir, tamano_bloque, unidades_disp_lote, dia_sim, fecha_simulacion, omitted_log_consolidado_ref, paso_actual_log=f"RDT Consumo {info_centro['Nombre']}"):
                            u_asig, p_asig = _calcular_cantidades_finales_asignacion(demanda_categoria_hoy, lote_a_consumir, tamano_bloque, unidades_disp_lote)
                            if u_asig > 0:
                                asignaciones_para_grafico_rdt_centro_caja.append({
                                    "Fecha": fecha_simulacion, 
                                    "Glosa SKU": lote_a_consumir.get("Glosa SKU", "Desconocido"),
                                    "Categoria": lote_a_consumir.get("Categoria"), 
                                    "unidades_asignadas": u_asig, 
                                    "source": lote_a_consumir.get("source_sim", lote_a_consumir.get("source")) 
                                })
                                _actualizar_inventario_lote_trabajo(lote_a_consumir, p_asig, u_asig) 
                                demanda_categoria_hoy -= p_asig

            # Calcular faltantes finales para esta caja en este centro
            for prod_sim_final in inventario_caja_para_simulacion: 
                if prod_sim_final.get("Unidades", 0) > 0:
                    ya_en_faltantes_por_restriccion = False
                    for item_f in matriz_faltantes_centro_caja:
                        if item_f["SKU"] == prod_sim_final.get("SKU") and item_f.get("Guia") == prod_sim_final.get("Guia"):
                            ya_en_faltantes_por_restriccion = True
                            item_f["unidades_no_consumidas"] = prod_sim_final.get("unidades_disponibles_orig") 
                            break
                    if not ya_en_faltantes_por_restriccion:
                        matriz_faltantes_centro_caja.append({
                            "SKU": prod_sim_final.get("SKU"),
                            "Glosa SKU": prod_sim_final.get("Glosa SKU"),
                            "Categoria": prod_sim_final.get("Categoria"),
                            "unidades_no_consumidas": prod_sim_final.get("unidades_disponibles_orig"),
                            "razon": f"No se consumen todas las unidades antes de vencer ({prod_sim_final['Fecha de vencimiento']}) o por capacidad del centro"
                        })
            
            if not matriz_faltantes_centro_caja:
                print(f"      ¡ÉXITO! El centro {info_centro['Nombre']} puede consumir todos los productos del correlativo {correlativo_id}.")
            else:
                print(f"      Matriz de Faltantes para Correlativo {correlativo_id} en Centro {info_centro['Nombre']}:")
                for item_faltante in matriz_faltantes_centro_caja:
                    print(f"        - SKU: {item_faltante['SKU']}, Glosa: {item_faltante['Glosa SKU']}, Categoría: {item_faltante['Categoria']}, Unidades no consumidas: {item_faltante['unidades_no_consumidas']}, Razón: {item_faltante['razon']}")

            # Generar gráfico de consumo por CATEGORÍA para este centro y caja
            if asignaciones_para_grafico_rdt_centro_caja:
                df_plot_rdt_full_caja_centro = pd.DataFrame(asignaciones_para_grafico_rdt_centro_caja)
                
                categorias_en_grafico = df_plot_rdt_full_caja_centro["Categoria"].unique()

                for cat_graf in categorias_en_grafico:
                    df_plot_rdt_cat = df_plot_rdt_full_caja_centro[df_plot_rdt_full_caja_centro["Categoria"] == cat_graf].copy() 
                    
                    if not df_plot_rdt_cat.empty and 'Fecha' in df_plot_rdt_cat.columns and 'unidades_asignadas' in df_plot_rdt_cat.columns and 'source' in df_plot_rdt_cat.columns:
                        print(f"\nDEBUG RDT: Intentando gráfico para Correlativo {correlativo_id}, Centro {info_centro['Nombre']}, Categoría {cat_graf}. Datos: {'NO VACÍO' if not df_plot_rdt_cat.empty else 'VACÍO'}")
                        try:
                            df_plot_rdt_cat.loc[:, 'Fecha_dt'] = pd.to_datetime(df_plot_rdt_cat['Fecha']) 
                            pivot_rdt_cat = df_plot_rdt_cat.pivot_table(index='Fecha_dt', columns=['source', 'Glosa SKU'], values='unidades_asignadas', aggfunc='sum', fill_value=0)
                            
                            if not pivot_rdt_cat.empty:
                                fig_rdt_cat, ax_rdt_cat = plt.subplots(figsize=(14, 7))
                                glosas_unicas_rdt_cat = pivot_rdt_cat.columns.get_level_values('Glosa SKU').unique()
                                
                                cmap = plt.get_cmap('tab20') 
                                color_map_rdt_cat = {glosa: cmap(i % cmap.N) for i, glosa in enumerate(glosas_unicas_rdt_cat)}

                                sources_rdt_cat = pivot_rdt_cat.columns.get_level_values('source').unique()
                                n_sources_rdt_cat = len(sources_rdt_cat)
                                bar_width_rdt_cat = 0.8 / n_sources_rdt_cat if n_sources_rdt_cat > 0 else 0.8
                                index_plt_rdt_cat = np.arange(len(pivot_rdt_cat.index))

                                labels_for_legend_rdt = {} 
                                for i, source_val_rdt in enumerate(sources_rdt_cat):
                                    bottom_rdt_cat = np.zeros(len(pivot_rdt_cat.index))
                                    x_pos_rdt_cat = index_plt_rdt_cat - (bar_width_rdt_cat * (n_sources_rdt_cat - 1) / 2) + i * bar_width_rdt_cat
                                    for glosa_sku_rdt in glosas_unicas_rdt_cat:
                                        if (source_val_rdt, glosa_sku_rdt) in pivot_rdt_cat.columns:
                                            values_rdt = pivot_rdt_cat[(source_val_rdt, glosa_sku_rdt)].values
                                            label_rdt = f"{glosa_sku_rdt} ({source_val_rdt})"
                                            if label_rdt not in labels_for_legend_rdt:
                                                ax_rdt_cat.bar(x_pos_rdt_cat, values_rdt, bar_width_rdt_cat, label=label_rdt, bottom=bottom_rdt_cat, color=color_map_rdt_cat.get(glosa_sku_rdt))
                                                labels_for_legend_rdt[label_rdt] = True
                                            else:
                                                ax_rdt_cat.bar(x_pos_rdt_cat, values_rdt, bar_width_rdt_cat, bottom=bottom_rdt_cat, color=color_map_rdt_cat.get(glosa_sku_rdt))
                                            bottom_rdt_cat += values_rdt
                                
                                ax_rdt_cat.set_title(f'Simulación Consumo RDT: Correlativo {correlativo_id}, Centro {info_centro["Nombre"]}, Categoría {cat_graf}')
                                ax_rdt_cat.set_xlabel("Fecha de Simulación")
                                ax_rdt_cat.set_ylabel("Unidades Consumidas")
                                ax_rdt_cat.set_xticks(index_plt_rdt_cat)
                                ax_rdt_cat.set_xticklabels(pivot_rdt_cat.index.strftime('%d-%m-%Y'), rotation=45, ha="right")
                                
                                handles_rdt_cat, labels_rdt_cat = ax_rdt_cat.get_legend_handles_labels()
                                by_label_rdt_cat = dict(zip(labels_rdt_cat, handles_rdt_cat)) 
                                ax_rdt_cat.legend(by_label_rdt_cat.values(), by_label_rdt_cat.keys(), title='Producto (Origen)', bbox_to_anchor=(1.05, 1), loc='upper left')
                                
                                guardar_grafico(fig_rdt_cat, f"RDT_Consumo_{correlativo_id}_{info_centro['Nombre']}_{cat_graf}")
                        except Exception as e_plot_rdt:
                            print(f"Advertencia: No se pudo generar el gráfico de consumo RDT para Correlativo {correlativo_id}, Centro {info_centro['Nombre']}, Categoría {cat_graf}: {e_plot_rdt}")
    
    print("--- FIN FLUJO RDT ---")
    return

def rdt_algorithm(inventario_rdt_completo, df_center_description, omitted_log_consolidado,
                db_credentials, ruta_queries, tipo, distancia_max_rdt=None):
                
    if distancia_max_rdt is not None:
        distancia_max_usuario = float(distancia_max_rdt)
        if distancia_max_usuario <= 0:
            print("Error: La distancia debe ser un número positivo.")
            return
    else:
        try:
            distancia_max_str = input(f"Por favor, ingrese la distancia máxima de búsqueda para RDT (km, por defecto 100): ") or "100" 
            distancia_max_usuario = float(distancia_max_str)
            if distancia_max_usuario <= 0:
                print("Error: La distancia debe ser un número positivo.")
                return
        except ValueError:
            print("Error: La distancia ingresada no es un número válido.")
            return
                
    ejecutar_flujo_rdt(
        inventario_rdt_completo=inventario_rdt_completo,
        distancia_max_usuario=distancia_max_usuario, 
        df_center_description_full=df_center_description, 
        fecha_actual_dt=datetime.combine(date.today(), datetime.min.time()),
        omitted_log_consolidado_ref=omitted_log_consolidado,
        db_credentials=db_credentials,
        ruta_queries=ruta_queries,
        tipo=tipo
    )