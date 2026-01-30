#!/usr/bin/env python
# -*- coding: utf-8 -*-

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
from datetime import datetime, timedelta, date, timezone
import warnings
import matplotlib.pyplot as plt
import matplotlib.dates as mdates
import numpy as np

from utils import (
    TOLERANCE,
    get_db_credentials_from_env,
    limpiar_directorio_graficos,
    get_day_names,
    obtener_datos_desde_db,
    leer_inventario_multisheet,
    procesar_inventario_desde_df,
    crear_mapeo_y_demanda_categorias,
    traducir_categorias_en_inventario,
    procesar_units_demand,
    leer_roster,
    expandir_demanda_semanal,
    asignar_dia_a_dia,
    post_procesar_faltantes_total,
    leer_query_desde_archivo,
    registrar_propuesta_warehouse_en_bd,
    guardar_grafico,
    _registrar_porciones_asignadas,
    _imprimir_resumen_requerimientos,
)

def main_hybrid_db():
    
    """
    Flujo principal del algoritmo que obtiene los datos desde la base de datos
    usando las credenciales de los Secretos de Colab.
    
    # --- Carga de Credenciales desde Secretos de Colab ---
    print("Cargando credenciales desde los Secretos de Colab...")
    db_credentials = {
        "dbname": userdata.get('DB_NAME'),
        "user": userdata.get('DB_USER'),
        "password": userdata.get('DB_PASSWORD'),
        "host": userdata.get('DB_HOST'),
        "port": userdata.get('DB_PORT')
    }
    
    if not all(db_credentials.values()):
        print("Error: Faltan una o más credenciales en los Secretos de Colab.")
        return
    """

    """
    Flujo principal que obtiene datos de Warehouse y RDT desde la BD
    y el resto desde un archivo Excel.
    """
    # --- Carga de Credenciales PostgreSQL ---
    limpiar_directorio_graficos()
    print("Configurando conexión a PostgreSQL...")
    
    try:
        db_credentials = get_db_credentials_from_env()
    except ValueError as e:
        print(f"Error: {e}")
        return
    
    print("Credenciales PostgreSQL configuradas correctamente.")

    # --- Carga de Datos desde Fuentes Híbridas ---
    ruta_base_drive = os.path.dirname(os.path.abspath(__file__))
    nombre_archivo_excel = "datos_integrados.xlsx"
    archivo = os.path.join(ruta_base_drive, nombre_archivo_excel)

    if not os.path.exists(archivo):
        print(f"Error CRÍTICO: No se encontró el archivo Excel de configuración en la ruta especificada: {archivo}")
        return

    print("\nCargando datos de configuración desde Excel...")
    try:
        df_center_description = pd.read_excel(archivo, sheet_name="CenterDescription", engine='openpyxl')
        demanda_porciones_data, id_a_categoria_map = crear_mapeo_y_demanda_categorias(archivo)
        if not demanda_porciones_data or not id_a_categoria_map: return
        sku_a_porciones_equivalentes, sku_a_categoria_id_map = procesar_units_demand(archivo)

        ct_inventario_general_con_id = leer_inventario_multisheet(archivo, "Center", "center", sku_a_porciones_equivalentes)
        ct_inventario_general = traducir_categorias_en_inventario(ct_inventario_general_con_id, id_a_categoria_map, sku_a_categoria_id_map)
        
        pantry_inventario_con_id = leer_inventario_multisheet(archivo, "Pantry", "pantry", sku_a_porciones_equivalentes)
        pantry_inventario_general = traducir_categorias_en_inventario(pantry_inventario_con_id, id_a_categoria_map, sku_a_categoria_id_map)
    except Exception as e:
        print(f"Error fatal durante la carga de datos desde Excel: {e}")
        return

    try:
        print("\nCargando inventarios desde la Base de Datos...")
        
        sql_warehouse = leer_query_desde_archivo('query_warehouse.sql')
        if sql_warehouse is None: return
        
        df_warehouse_raw = obtener_datos_desde_db(sql_warehouse, db_credentials, "postgresql")
        if df_warehouse_raw.empty: print("Advertencia: La consulta de Warehouse no devolvió datos.")
        
        wh_completo_procesado = procesar_inventario_desde_df(df_warehouse_raw, "warehouse", sku_a_porciones_equivalentes)
        wh_completo = traducir_categorias_en_inventario(wh_completo_procesado, id_a_categoria_map, sku_a_categoria_id_map)
        
        # sql_rdt = leer_query_desde_archivo('query_rdt.sql')
        # if sql_rdt is None: return

        # df_rdt_raw = obtener_datos_desde_db(sql_rdt, db_credentials, "postgresql")
        # if df_rdt_raw.empty: print("Advertencia: La consulta de RDT no devolvió datos.")
        
        # inventario_rdt_completo = procesar_inventario_desde_df(df_rdt_raw, "rdt_oferente", sku_a_porciones_equivalentes)
        # inventario_rdt_completo = traducir_categorias_en_inventario(inventario_rdt_completo, id_a_categoria_map, sku_a_categoria_id_map)
        
        print("\nTodos los datos han sido cargados y procesados.")
    
    except Exception as e:
        print(f"Error fatal durante la carga de datos desde la BD: {e}")
        return

    # --- Selección de Flujo ---
    print("\nCentros disponibles (para referencia):")
    if 'df_center_description' in locals(): 
        print(df_center_description[["Nombre", "Beneficiarios", "Prioridad", "Sellos", "Canasta", "Despensa Social", "Distancia"]].fillna('').to_string(index=False))
    
    while True:
        flujo_seleccionado_str = input("\nPor favor, ingrese el flujo a simular: (1) Flujo Bodega / (2) Flujo RDT: ")
        if flujo_seleccionado_str in ["1", "2"]:
            break
        print("Opción no válida. Por favor, ingrese 1 o 2.")

    omitted_log_consolidado = [] 

    if flujo_seleccionado_str == "1":
        print("\n--- INICIO FLUJO BODEGA ---")
        centro_seleccionado_input = input(f"\nPor favor, ingrese el nombre del centro (ej. 'Centro 1114'): ") or "Centro 1114"
        centro_seleccionado = centro_seleccionado_input
        try:
            centro_seleccionado = int(centro_seleccionado_input)
        except ValueError:
            centro_seleccionado = centro_seleccionado_input

        fecha_retiro_str = input(f"Por favor, ingrese la fecha de retiro (dd-mm-yyyy) (hoy por defecto): ") or datetime.today().strftime("%d-%m-%Y")
        try:
            num_dias_str = input(f"Por favor, ingrese el número de días de cobertura (por defecto 10): ") or "10"
            num_dias = int(num_dias_str)
        except ValueError:
            print("Error: El número de días debe ser un entero.")
            return

        centro_info_df = df_center_description[df_center_description["Nombre"] == centro_seleccionado]
        if centro_info_df.empty:
            print(f"Error: No se encontró información para el centro '{centro_seleccionado}'.")
            return
        centro_info = centro_info_df.iloc[0]
        try:
            beneficiarios_total_centro = int(centro_info["Beneficiarios"])
            prioridad_maxima = float(centro_info["Prioridad"])
            if pd.isna(prioridad_maxima): prioridad_maxima = float('inf')
            canasta_status = 0
            canasta_val = centro_info.get("Canasta")
            if pd.notna(canasta_val):
                try:
                    if math.isclose(float(canasta_val), 1.0): canasta_status = 1
                except:
                     if str(canasta_val).strip() == '1': canasta_status = 1
            es_despensa_social = False
            demanda_social_val = centro_info.get("Despensa Social")
            if pd.notna(demanda_social_val):
                try:
                    if math.isclose(float(demanda_social_val), 1.0): es_despensa_social = True
                except:
                    if str(demanda_social_val).strip() == '1': es_despensa_social = True
        except (ValueError, TypeError) as e:
             print(f"Error en los datos del centro '{centro_seleccionado}': {e}")
             return
        sellos_excluidos_str = centro_info["Sellos"]
        sellos_excluidos = [s.strip().upper() for s in str(sellos_excluidos_str).split(',') if s.strip()] if pd.notna(sellos_excluidos_str) else []
        try:
            fecha_retiro_dt = datetime.strptime(fecha_retiro_str, "%d-%m-%Y")
        except ValueError:
            print("Error: Formato de fecha de retiro inválido. Use dd-mm-yyyy.")
            return
        if num_dias <= 0:
            print("Error: El número de días debe ser positivo.")
            return

        ct_completo = pantry_inventario_general if es_despensa_social else ct_inventario_general
        if ct_inventario_general and any("NombreCentroInventario" in lote for lote in ct_inventario_general if isinstance(lote, dict)):
             ct_completo = [l for l in ct_inventario_general if l.get("NombreCentroInventario") == centro_seleccionado]

        familias_data = None
        if canasta_status == 1 and not es_despensa_social:
             familias_data = leer_roster(archivo, centro_seleccionado)
             if familias_data is None: return
             if not familias_data: canasta_status = 0
             else:
                 suma_benef_roster = sum(familias_data.values())
                 if suma_benef_roster != beneficiarios_total_centro:
                      print(f"Advertencia: Suma Roster ({suma_benef_roster}) != Benef. centro ({beneficiarios_total_centro}).")
                 print(f"Centro '{centro_seleccionado}' con Canastas. Familias: {len(familias_data)}")
        elif canasta_status == 1 and es_despensa_social:
            canasta_status = 0

        hoy = datetime.combine(date.today(), datetime.min.time())
        delta_dias = (fecha_retiro_dt - hoy).days
        df_pre_asig_total = pd.DataFrame()

        if delta_dias > 0:
            print(f"\n--- PRE-PROCESAMIENTO: Simulación de consumo desde HOY ({hoy.strftime('%d-%m-%Y')}) hasta víspera de retiro ({ (fecha_retiro_dt - timedelta(days=1)).strftime('%d-%m-%Y') }) ---")
            ct_preproceso = [l.copy() for l in ct_completo]
            ct_update_map = {lote['lote_id']: lote['porciones_disponibles'] for lote in ct_preproceso}
            benef_preproceso = beneficiarios_total_centro

            for cat_pre, data_dem_pre in demanda_porciones_data.items():
                patt_pre = data_dem_pre["pattern"]
                origen_cat_pre = data_dem_pre["origen"]
                if es_despensa_social and origen_cat_pre not in ["Despensa", "Ambas"]: continue
                if not es_despensa_social and origen_cat_pre not in ["Centro", "Ambas"]: continue

                ct_cat_simulacion = [l.copy() for l in ct_preproceso if l.get("Categoria") == cat_pre]
                if not ct_cat_simulacion: continue
                try: dem_cat_pre = expandir_demanda_semanal(patt_pre, hoy, delta_dias, benef_preproceso)
                except Exception as e: print(f"Error calculando demanda pre-procesamiento para {cat_pre}: {e}"); continue

                df_pre_asig, _, inv_ct_modificado_pre, log_pre = asignar_dia_a_dia(
                    ct_cat_simulacion, dem_cat_pre, hoy, delta_dias, prioridad_maxima, sellos_excluidos, cat_pre
                )
                omitted_log_consolidado.extend(log_pre)
                for lote_mod in inv_ct_modificado_pre:
                     lote_id_mod = lote_mod.get("lote_id")
                     if lote_id_mod is not None: ct_update_map[lote_id_mod] = lote_mod['porciones_disponibles']
                if not df_pre_asig.empty: df_pre_asig_total = pd.concat([df_pre_asig_total, df_pre_asig], ignore_index=True)

            for lote_ct_original in ct_completo:
                lote_id = lote_ct_original.get("lote_id")
                if lote_id in ct_update_map:
                    lote_ct_original["porciones_disponibles"] = ct_update_map[lote_id]
                    ppu = lote_ct_original.get("porciones_por_unidad", 1)
                    if ppu > TOLERANCE: lote_ct_original["unidades_disponibles_orig"] = math.floor(lote_ct_original["porciones_disponibles"] / ppu)
                    else: pass
            print("--- FIN PRE-PROCESAMIENTO ---")
            if not df_pre_asig_total.empty:
                 print("\n--- Resumen Consumo Pre-Retiro (Inventario Local) ---")
                 cols_pre_display = ["Fecha", "Guia", "SKU", "Glosa SKU", "Categoria", "porciones_asignadas", "unidades_asignadas", "source"]
                 print(df_pre_asig_total[[col for col in cols_pre_display if col in df_pre_asig_total.columns]].round(2).to_string(index=False))

        dias_sem = get_day_names(fecha_retiro_dt, num_dias)
        df_propuesta_total_warehouse_final = pd.DataFrame()

        categorias_a_procesar_filtradas = []
        for cat_iter, data_dem_iter in demanda_porciones_data.items():
            origen_cat = data_dem_iter["origen"]
            if es_despensa_social:
                if origen_cat in ["Despensa", "Ambas"]: categorias_a_procesar_filtradas.append(cat_iter)
            else:
                if origen_cat in ["Centro", "Ambas"]: categorias_a_procesar_filtradas.append(cat_iter)

        if canasta_status == 1 and familias_data:
            print("\n--- INICIO PROCESAMIENTO POR CANASTAS (FAMILIAS) ---")
            df_unif_total_todas_familias = pd.DataFrame()
            df_post_total_todas_familias = pd.DataFrame()
            inventario_global_map = {l['lote_id']: l['porciones_disponibles'] for l in wh_completo + ct_completo}
            familias_ordenadas = sorted(familias_data.items())

            for familia_id, beneficiarios_familia in familias_ordenadas:
                print(f"\n--- PROCESANDO Familia {familia_id} ({beneficiarios_familia} beneficiarios) ---")
                for cat in categorias_a_procesar_filtradas:
                    print(f"\n--- Categoría: {cat} para Familia {familia_id} ---")
                    data_dem_cat = demanda_porciones_data.get(cat)
                    if not data_dem_cat: continue
                    patt = data_dem_cat["pattern"]
                    cat_equivalente = data_dem_cat.get("equivalente")
                    try:
                        dem_cat_familia = expandir_demanda_semanal(patt, fecha_retiro_dt, num_dias, beneficiarios_familia)
                        print(f"Demanda diaria familia (porciones): {list(map(lambda x: int(round(x)), dem_cat_familia))}")
                    except Exception as e: print(f"Error calculando demanda para {cat}, Familia {familia_id}: {e}"); continue

                    ct_cat_actual = [l.copy() for l in ct_completo if l.get("Categoria") == cat and inventario_global_map.get(l['lote_id'], 0) > TOLERANCE]
                    for l_ct in ct_cat_actual: l_ct["porciones_disponibles"] = inventario_global_map.get(l_ct['lote_id'], 0)

                    wh_cat_principal_actual = [l.copy() for l in wh_completo if l.get("Categoria") == cat and inventario_global_map.get(l['lote_id'], 0) > TOLERANCE]
                    for l_wh in wh_cat_principal_actual: l_wh["porciones_disponibles"] = inventario_global_map.get(l_wh['lote_id'], 0)

                    print("\n--- PASO 1: Algoritmo Capacidad Consumo (WH Only - Informativo Familia) ---")
                    df_wh_asig_p1, _, _, log_p1 = asignar_dia_a_dia(wh_cat_principal_actual.copy(), dem_cat_familia, fecha_retiro_dt, num_dias, prioridad_maxima, sellos_excluidos, cat)
                    omitted_log_consolidado.extend(log_p1)
                    if not df_wh_asig_p1.empty:
                        print(df_wh_asig_p1.round({'porciones_asignadas': 2}).to_string(index=False))
                        print(f"DEBUG: Intentando gráfico PASO 1 para Familia {familia_id}, Cat {cat}. Datos df_wh_asig_p1: {'NO VACÍO' if not df_wh_asig_p1.empty else 'VACÍO'}")
                        try:
                            df_plot_p1_fam = df_wh_asig_p1.copy()
                            if not df_plot_p1_fam.empty and 'Fecha' in df_plot_p1_fam.columns and 'unidades_asignadas' in df_plot_p1_fam.columns:
                                df_plot_p1_fam['Fecha_dt'] = pd.to_datetime(df_plot_p1_fam['Fecha'], format='%d-%m-%Y')
                                pivot_p1_fam = df_plot_p1_fam.pivot_table(index='Fecha_dt', columns='Glosa SKU', values='unidades_asignadas', aggfunc='sum', fill_value=0)
                                if not pivot_p1_fam.empty:
                                    fig1_fam, ax1_fam = plt.subplots(figsize=(12, 6))
                                    pivot_p1_fam.plot(kind='bar', stacked=True, ax=ax1_fam)
                                    ax1_fam.set_title(f'PASO 1: Capacidad WH - Unidades Asignadas por Día y SKU (Familia {familia_id} - {cat})')
                                    ax1_fam.set_xlabel("Fecha")
                                    ax1_fam.set_ylabel("Unidades Asignadas")
                                    ax1_fam.set_xticks(np.arange(len(pivot_p1_fam.index)))
                                    ax1_fam.set_xticklabels(pivot_p1_fam.index.strftime('%d-%m-%Y'), rotation=45, ha="right")
                                    ax1_fam.legend(title='Glosa SKU', bbox_to_anchor=(1.05, 1), loc='upper left')
                                    # plt.tight_layout()
                                    # plt.show()
                        except Exception as e_plot:
                            print(f"Advertencia: No se pudo generar el gráfico para el Paso 1 (Familia {familia_id}): {e_plot}")
                    else: print(f"  (No hay capacidad WH para Familia {familia_id} en Categoría {cat})")


                    print(f"\n--- PASO 2: Algoritmo Asignación Unificada (Familia {familia_id}) ---")
                    inv_all_cat_actual_p2 = ct_cat_actual + wh_cat_principal_actual
                    df_unif_asig, df_unif_falt, inv_all_mod, log_p2 = asignar_dia_a_dia(inv_all_cat_actual_p2, dem_cat_familia, fecha_retiro_dt, num_dias, prioridad_maxima, sellos_excluidos, cat)
                    omitted_log_consolidado.extend(log_p2)

                    if not df_unif_asig.empty and 'lote_id' in df_unif_asig.columns:
                        consumo_paso2_total = df_unif_asig.groupby('lote_id')['porciones_asignadas'].sum()
                        for lote_id, porciones_consumidas in consumo_paso2_total.items():
                            if lote_id in inventario_global_map: inventario_global_map[lote_id] = max(0, inventario_global_map[lote_id] - porciones_consumidas)
                        df_unif_asig['Familia'] = familia_id
                        df_unif_total_todas_familias = pd.concat([df_unif_total_todas_familias, df_unif_asig], ignore_index=True)
                        print(f"  Asignaciones unificadas realizadas para Familia {familia_id}, Categoría {cat}.")
                        print(f"DEBUG: Intentando gráfico PASO 2 para Familia {familia_id}, Cat {cat}. Datos df_unif_asig: {'NO VACÍO' if not df_unif_asig.empty else 'VACÍO'}")
                        try:
                            df_plot_p2_fam = df_unif_asig.copy()
                            if not df_plot_p2_fam.empty and 'Fecha' in df_plot_p2_fam.columns and 'unidades_asignadas' in df_plot_p2_fam.columns and 'source' in df_plot_p2_fam.columns:
                                df_plot_p2_fam['Fecha_dt'] = pd.to_datetime(df_plot_p2_fam['Fecha'], format='%d-%m-%Y')
                                pivot_p2_fam = df_plot_p2_fam.pivot_table(index='Fecha_dt', columns=['source', 'Glosa SKU'], values='unidades_asignadas', aggfunc='sum', fill_value=0)
                                if not pivot_p2_fam.empty:
                                    color_map_p1_canasta_fam = None
                                    if 'pivot_p1_fam' in locals() and hasattr(pivot_p1_fam, 'columns'):
                                         color_map_p1_canasta_fam = {label: f'C{i}' for i, label in enumerate(pivot_p1_fam.columns)}

                                    fig2_fam, ax2_fam = plt.subplots(figsize=(14, 7))
                                    sources = pivot_p2_fam.columns.get_level_values('source').unique()
                                    glosas = pivot_p2_fam.columns.get_level_values('Glosa SKU').unique()
                                    n_sources = len(sources)
                                    bar_width = 0.8 / n_sources
                                    index_plt_fam = np.arange(len(pivot_p2_fam.index))

                                    for i, source_val in enumerate(sources):
                                        bottom = np.zeros(len(pivot_p2_fam.index))
                                        x_pos = index_plt_fam - (bar_width * (n_sources - 1) / 2) + i * bar_width
                                        for j, glosa in enumerate(glosas):
                                            if (source_val, glosa) in pivot_p2_fam.columns:
                                                values = pivot_p2_fam[(source_val, glosa)].values
                                                color = color_map_p1_canasta_fam.get(glosa) if color_map_p1_canasta_fam else f'C{j}'
                                                label = f"{glosa} ({source_val})" if i == 0 and j < 10 else ""
                                                ax2_fam.bar(x_pos, values, bar_width, label=label, bottom=bottom, color=color)
                                                bottom += values
                                    ax2_fam.set_title(f'PASO 2: Asignación Unificada - Unidades por Día, SKU y Origen (Familia {familia_id} - {cat})')
                                    ax2_fam.set_xlabel("Fecha")
                                    ax2_fam.set_ylabel("Unidades Asignadas")
                                    ax2_fam.set_xticks(index_plt_fam)
                                    ax2_fam.set_xticklabels(pivot_p2_fam.index.strftime('%d-%m-%Y'), rotation=45, ha="right")
                                    handles, labels_plt_fam = ax2_fam.get_legend_handles_labels()
                                    unique_labels_p2_fam = {}
                                    for handle, label_text in zip(handles, labels_plt_fam):
                                         if label_text and label_text.split(' (')[0] not in unique_labels_p2_fam : unique_labels_p2_fam[label_text.split(' (')[0]] = handle
                                    ax2_fam.legend(unique_labels_p2_fam.values(), unique_labels_p2_fam.keys(), title='Glosa SKU', bbox_to_anchor=(1.05, 1), loc='upper left')
                                    # plt.tight_layout()
                                    # plt.show()
                        except Exception as e_plot:
                            print(f"Advertencia: No se pudo generar el gráfico para el Paso 2 (Familia {familia_id}): {e_plot}")
                    else: print(f"  No se realizaron asignaciones unificadas para Familia {familia_id}, Categoría {cat}.")

                    print(f"\n--- PASO 2.1: Post-Procesamiento Faltante Total (Familia {familia_id}) ---")
                    df_post_asig, falt_final_num_familia, log_p2_1 = pd.DataFrame(), 0.0, []
                    if not df_unif_falt.empty and df_unif_falt['porciones_faltantes'].sum() > TOLERANCE:
                        inv_post_proc_familia = []
                        for l_id, porc_disp in inventario_global_map.items():
                            lote_original = next((l_orig for l_orig in wh_completo + ct_completo if l_orig['lote_id'] == l_id), None)
                            if lote_original and (lote_original.get("Categoria") == cat or (cat_equivalente and lote_original.get("Categoria") == cat_equivalente)):
                                l_copy_post = lote_original.copy(); l_copy_post["porciones_disponibles"] = porc_disp
                                ppu = l_copy_post.get("porciones_por_unidad", 1)
                                if ppu > TOLERANCE: l_copy_post["unidades_disponibles_orig"] = math.floor(porc_disp / ppu)
                                else: l_copy_post["unidades_disponibles_orig"] = 0
                                if l_copy_post["porciones_disponibles"] > TOLERANCE or l_copy_post.get("unidades_disponibles_orig", 0) > 0:
                                    inv_post_proc_familia.append(l_copy_post)
                        df_post_asig, falt_final_num_familia, log_p2_1 = post_procesar_faltantes_total(df_unif_falt, inv_post_proc_familia, fecha_retiro_dt, num_dias, dem_cat_familia, prioridad_maxima, sellos_excluidos)
                        omitted_log_consolidado.extend(log_p2_1)
                        if not df_post_asig.empty and 'lote_id' in df_post_asig.columns:
                            consumo_paso2_1 = df_post_asig.groupby('lote_id')['porciones_asignadas'].sum()
                            for lote_id, porciones_consumidas in consumo_paso2_1.items():
                                if lote_id in inventario_global_map: inventario_global_map[lote_id] = max(0, inventario_global_map[lote_id] - porciones_consumidas)
                            df_post_asig['Familia'] = familia_id
                            df_post_total_todas_familias = pd.concat([df_post_total_todas_familias, df_post_asig], ignore_index=True)
                            print(f"  Asignaciones post-proceso realizadas para Familia {familia_id}, Categoría {cat}.")
                        else: print(f"  No hubo asignaciones post-proceso para Familia {familia_id}, Categoría {cat}.")
                    else: print(f"  No hubo faltantes del Paso 2 para post-procesar para Familia {familia_id}, Categoría {cat}.")

                    print(f"DEBUG: Intentando gráfico PASO 2.1 para Familia {familia_id}, Cat {cat}. Datos df_unif_falt: {'NO VACÍO' if not df_unif_falt.empty else 'VACÍO'}")
                    if not df_unif_falt.empty and df_unif_falt['porciones_faltantes'].sum() > TOLERANCE:
                        try:
                            df_plot_p2_1_fam = df_unif_falt.copy()
                            if not df_plot_p2_1_fam.empty and 'Fecha' in df_plot_p2_1_fam.columns:
                                df_plot_p2_1_fam['Fecha_dt'] = pd.to_datetime(df_plot_p2_1_fam['Fecha'], format='%d-%m-%Y')
                                df_plot_p2_1_fam = df_plot_p2_1_fam.sort_values('Fecha_dt')
                                if not df_plot_p2_1_fam.empty:
                                     fig3_fam, ax3_fam = plt.subplots(figsize=(12, 6))
                                     ax3_fam.bar(df_plot_p2_1_fam['Fecha_dt'], df_plot_p2_1_fam['porciones_faltantes'])
                                     ax3_fam.set_title(f'PASO 2.1: Faltantes Diarios ANTES de Post-Proceso (Familia {familia_id} - {cat})')
                                     ax3_fam.set_xlabel("Fecha")
                                     ax3_fam.set_ylabel("Porciones Faltantes")
                                     ax3_fam.tick_params(axis='x', rotation=45)
                                     ax3_fam.xaxis.set_major_formatter(mdates.DateFormatter('%d-%m-%Y'))
                                     # plt.tight_layout()
                                     # plt.show()
                        except Exception as e_plot:
                            print(f"Advertencia: No se pudo generar el gráfico de faltantes para el Paso 2.1 (Familia {familia_id}): {e_plot}")

            print("\n--- PASO 3: Consumo Primer Día (Consolidado Todas las Familias) ---")
            df_inventario_final_total_canasta = pd.concat([df_unif_total_todas_familias, df_post_total_todas_familias], ignore_index=True)
            if not df_inventario_final_total_canasta.empty:
                if 'dia' in df_inventario_final_total_canasta.columns:
                    df_consumo_dia0_total = df_inventario_final_total_canasta[df_inventario_final_total_canasta['dia'] == 0].copy()
                    if not df_consumo_dia0_total.empty:
                        df_consumo_display_paso3 = df_consumo_dia0_total.groupby(
                             ['SKU', 'Glosa SKU', 'Categoria', 'Embalaje', 'Divisible', 'Es unidad', 'source', 'Fecha Vencimiento Original', 'Prioridad', 'Sellos'],
                             as_index=False, dropna=False
                         ).agg(
                             porciones_asignadas=('porciones_asignadas', 'sum'),
                             unidades_asignadas=('unidades_asignadas', 'sum')
                         )
                        consumo_cols_paso3 = ["SKU", "Glosa SKU", "Categoria", "unidades_asignadas", "porciones_asignadas", "Fecha Vencimiento Original", "Prioridad", "Sellos", "Embalaje", "Divisible", "Es unidad", "source"]
                        df_consumo_display_paso3 = df_consumo_display_paso3.rename(columns={"unidades_asignadas": "Unidades", "porciones_asignadas": "Porciones"})
                        df_consumo_display_paso3 = df_consumo_display_paso3[[col for col in consumo_cols_paso3 if col in df_consumo_display_paso3.columns]]
                        print(f"Consumo total estimado del primer día ({fecha_retiro_dt.strftime('%d-%m-%Y')}):")
                        print(df_consumo_display_paso3.round({'Porciones': 2}).to_string(index=False))
                    else: print(f"No hubo asignaciones consolidadas para el primer día ({fecha_retiro_dt.strftime('%d-%m-%Y')}).")
                else: print("Error: Falta la columna 'dia' en las asignaciones acumuladas.")
            else: print("No hubo asignaciones consolidadas para calcular el consumo del primer día.")

            print("\n--- PASO 4: Propuesta (Agrupación Warehouse - Consolidado Todas las Familias) ---")
            df_propuesta_total_warehouse_final = pd.concat([
                df_unif_total_todas_familias[df_unif_total_todas_familias['source'] == 'warehouse'] if not df_unif_total_todas_familias.empty else pd.DataFrame(),
                df_post_total_todas_familias[df_post_total_todas_familias['source'] == 'warehouse'] if not df_post_total_todas_familias.empty else pd.DataFrame()
            ], ignore_index=True)
            if not df_propuesta_total_warehouse_final.empty:
                df_propuesta_wh = df_propuesta_total_warehouse_final.copy()
                df_propuesta_wh['porciones_asignadas'] = pd.to_numeric(df_propuesta_wh['porciones_asignadas'], errors='coerce').fillna(0)
                df_propuesta_wh['unidades_asignadas'] = pd.to_numeric(df_propuesta_wh['unidades_asignadas'], errors='coerce').fillna(0).astype(int)
                if 'Fecha Vencimiento Original' in df_propuesta_wh.columns:
                     df_propuesta_wh['Fecha Vencimiento Original_dt'] = pd.to_datetime(df_propuesta_wh['Fecha Vencimiento Original'], format='%d-%m-%Y', errors='coerce')
                else: df_propuesta_wh['Fecha Vencimiento Original_dt'] = pd.NaT
                df_propuesta_agrupada = df_propuesta_wh.groupby(['Guia', 'SKU'], as_index=False).agg(
                    **{'Categoria': pd.NamedAgg(column='Categoria', aggfunc='first'), 'Glosa SKU': pd.NamedAgg(column='Glosa SKU', aggfunc='first'), 'porciones_asignadas': pd.NamedAgg(column='porciones_asignadas', aggfunc='sum'), 'unidades_asignadas': pd.NamedAgg(column='unidades_asignadas', aggfunc='sum'), 'Fecha Vencimiento Original_dt': pd.NamedAgg(column='Fecha Vencimiento Original_dt', aggfunc='min'), 'Prioridad': pd.NamedAgg(column='Prioridad', aggfunc='first'), 'Sellos': pd.NamedAgg(column='Sellos', aggfunc='first'), 'Embalaje': pd.NamedAgg(column='Embalaje', aggfunc='first'), 'Divisible': pd.NamedAgg(column='Divisible', aggfunc='first'), 'Es unidad': pd.NamedAgg(column='Es unidad', aggfunc='first'), 'source': pd.NamedAgg(column='source', aggfunc='first')}
                )
                if 'Fecha Vencimiento Original_dt' in df_propuesta_agrupada.columns:
                    df_propuesta_agrupada['Fecha Vencimiento Original'] = df_propuesta_agrupada['Fecha Vencimiento Original_dt'].dt.strftime('%d-%m-%Y')
                    df_propuesta_ordenada = df_propuesta_agrupada.sort_values(by=['Categoria', 'Fecha Vencimiento Original_dt'], ascending=[True, True])
                else:
                     df_propuesta_ordenada = df_propuesta_agrupada.sort_values(by=['Categoria'], ascending=[True])
                cols_propuesta_final = ["Categoria", "Guia", "SKU", "Glosa SKU", "porciones_asignadas", "unidades_asignadas", "Fecha Vencimiento Original", "Prioridad", "Sellos", "Embalaje", "Divisible", "Es unidad", "source"]
                cols_existentes = [col for col in cols_propuesta_final if col in df_propuesta_ordenada.columns]
                df_propuesta_final_display = df_propuesta_ordenada[cols_existentes]
                print("Propuesta consolidada de asignaciones desde Warehouse (Todas las Familias):")
                print(df_propuesta_final_display.round({'porciones_asignadas': 2}).to_string(index=False))

                if not df_propuesta_total_warehouse_final.empty:
                    print("\n--- Propuesta resumida de asignación. ---")
                    df_resumen = df_propuesta_total_warehouse_final.copy()
                    df_resumen['Fecha Vencimiento Original_dt'] = pd.to_datetime(df_resumen['Fecha Vencimiento Original'], format='%d-%m-%Y', errors='coerce')
                    df_resumen_agrupado = df_resumen.groupby(['Categoria', 'Glosa SKU'], as_index=False).agg(
                        unidades_asignadas=('unidades_asignadas', 'sum'),
                        Fecha_Vencimiento_Mas_Cercana=('Fecha Vencimiento Original_dt', 'min')
                    )
                    if 'Fecha_Vencimiento_Mas_Cercana' in df_resumen_agrupado.columns:
                        df_resumen_agrupado['Fecha Vencimiento Original'] = df_resumen_agrupado['Fecha_Vencimiento_Mas_Cercana'].dt.strftime('%d-%m-%Y')
                    cols_resumen_display = ['Categoria', 'Glosa SKU', 'unidades_asignadas', 'Fecha Vencimiento Original']
                    print(df_resumen_agrupado[[col for col in cols_resumen_display if col in df_resumen_agrupado.columns]].to_string(index=False))

                if usar_bd and db_credentials and center_id and not df_propuesta_total_warehouse_final.empty:
                    print("\n--- REGISTRANDO PROPUESTA DE WAREHOUSE EN BASE DE DATOS ---")
                    try:
                        offer_id = registrar_propuesta_warehouse_en_bd(
                            df_propuesta_total_warehouse_final,
                            center_id,
                            db_credentials,
                            ruta_queries,
                            channel='SAN_BERNARDO_WAREHOUSE',
                            observations=f"Propuesta automática {datetime.now().isoformat()}",
                            dias_cobertura=num_dias,
                            center_supply_request_id=request_id
                        )
                        if offer_id:
                            print(f"✓ Propuesta registrada exitosamente. Offer ID: {offer_id}")
                            result_offer_id = offer_id
                            print(f"DEBUG: result_offer_id asignado a: {result_offer_id}")
                        else:
                            print("⚠ No se pudo registrar la propuesta en BD.")
                    except Exception as e:
                        print(f"✗ Error al registrar la propuesta en BD: {e}")
            else: print("No se generaron asignaciones desde Warehouse para la propuesta consolidada.")

        else: # Flujo para Centros SIN Canastas (o Despensas Sociales)
            print(f"\n--- Centro opera SIN Canastas (o es Despensa Social: {es_despensa_social}) ---")
            df_asignaciones_paso2_total_nc = pd.DataFrame()
            df_asignaciones_paso2_1_total_nc = pd.DataFrame()
            df_propuesta_total_warehouse_final = pd.DataFrame() # Ya está definida arriba, la reutilizamos

            for cat in categorias_a_procesar_filtradas:
                print(f"\n==================== Categoría: {cat} ====================")
                data_dem_cat = demanda_porciones_data.get(cat)
                if not data_dem_cat: continue
                patt = data_dem_cat["pattern"]
                cat_equivalente = data_dem_cat.get("equivalente")
                try:
                    dem_cat = expandir_demanda_semanal(patt, fecha_retiro_dt, num_dias, beneficiarios_total_centro)
                    print(f"Demanda diaria (porciones): {list(map(lambda x: int(round(x)), dem_cat))}")
                except Exception as e: print(f"Error calculando demanda para {cat}: {e}"); continue

                ct_cat = [l.copy() for l in ct_completo if l.get("Categoria") == cat]
                wh_cat_principal = [l.copy() for l in wh_completo if l.get("Categoria") == cat]
                wh_cat_equivalente = []
                if cat_equivalente and cat_equivalente != cat and es_despensa_social:
                    wh_cat_equivalente = [l.copy() for l in wh_completo if l.get("Categoria") == cat_equivalente]

                print("\n--- PASO 1: Algoritmo Capacidad Consumo (Considera sólo inventario de Warehouse) ---")
                inv_paso1_actual = wh_cat_principal.copy()
                if wh_cat_equivalente: inv_paso1_actual.extend(wh_cat_equivalente.copy())
                df_wh_asig_paso1, _, _, log_p1 = asignar_dia_a_dia(inv_paso1_actual, dem_cat, fecha_retiro_dt, num_dias, prioridad_maxima, sellos_excluidos, cat)
                omitted_log_consolidado.extend(log_p1)
                if not df_wh_asig_paso1.empty:
                    print(f"Asignaciones posibles solo desde Warehouse para {cat} (incl. equivalentes):")
                    print(df_wh_asig_paso1.round({'porciones_asignadas': 2}).to_string(index=False))
                    print(f"DEBUG: Intentando gráfico PASO 1 para {cat}. Datos df_wh_asig_paso1: {'NO VACÍO' if not df_wh_asig_paso1.empty else 'VACÍO'}")
                    try:
                        df_plot_p1_nc = df_wh_asig_paso1.copy()
                        if not df_plot_p1_nc.empty and 'Fecha' in df_plot_p1_nc.columns and 'unidades_asignadas' in df_plot_p1_nc.columns:
                            df_plot_p1_nc['Fecha_dt'] = pd.to_datetime(df_plot_p1_nc['Fecha'], format='%d-%m-%Y')
                            pivot_p1_nc = df_plot_p1_nc.pivot_table(index='Fecha_dt', columns='Glosa SKU', values='unidades_asignadas', aggfunc='sum', fill_value=0)
                            if not pivot_p1_nc.empty:
                                '''
                                fig1_nc, ax1_nc = plt.subplots(figsize=(12, 6))
                                pivot_p1_nc.plot(kind='bar', stacked=True, ax=ax1_nc)
                                ax1_nc.set_title(f'PASO 1: Capacidad WH - Unidades Asignadas por Día y SKU ({cat})')
                                ax1_nc.set_xlabel("Fecha")
                                ax1_nc.set_ylabel("Unidades Asignadas")
                                ax1_nc.set_xticks(np.arange(len(pivot_p1_nc.index)))
                                ax1_nc.set_xticklabels(pivot_p1_nc.index.strftime('%d-%m-%Y'), rotation=45, ha="right")
                                ax1_nc.legend(title='Glosa SKU', bbox_to_anchor=(1.05, 1), loc='upper left')
                                plt.tight_layout()
                                plt.show()
                                '''
                                fig, ax = plt.subplots(figsize=(12, 6))
                                pivot_p1_nc.plot(kind='bar', stacked=True, ax=ax)
                                ax.set_title(f'PASO 1: Capacidad WH - Unidades Asignadas por Día y SKU ({cat})')
                                ax.set_xlabel("Fecha"); ax.set_ylabel("Unidades Asignadas")
                                plt.xticks(rotation=45, ha="right"); ax.legend(title='Glosa SKU', bbox_to_anchor=(1.05, 1), loc='upper left')
                                guardar_grafico(fig, f"PASO1_WH_Capacidad_{cat}")
                    except Exception as e_plot:
                        print(f"Advertencia: No se pudo generar el gráfico para el Paso 1: {e_plot}")
                else: print(f"No se realizaron asignaciones posibles solo desde Warehouse para {cat}.")

                print("\n--- PASO 2: Algoritmo de Asignación (Considera inventarios unificados WH + Centro/Pantry) ---")
                inv_all_cat_paso2 = ct_cat.copy() + wh_cat_principal.copy()
                if cat_equivalente and cat_equivalente != cat and es_despensa_social:
                    inv_all_cat_paso2.extend(wh_cat_equivalente.copy())

                df_unif_asig, df_unif_falt, inv_all_mod, log_p2 = asignar_dia_a_dia(inv_all_cat_paso2, dem_cat, fecha_retiro_dt, num_dias, prioridad_maxima, sellos_excluidos, cat)
                omitted_log_consolidado.extend(log_p2)
                if not df_unif_asig.empty:
                    df_asignaciones_paso2_total_nc = pd.concat([df_asignaciones_paso2_total_nc, df_unif_asig], ignore_index=True)
                    print(f"Asignaciones unificadas para {cat}:")
                    print(df_unif_asig.round({'porciones_asignadas': 2}).to_string(index=False))
                    df_propuesta_total_warehouse_final = pd.concat([df_propuesta_total_warehouse_final, df_unif_asig[df_unif_asig['source'] == 'warehouse']], ignore_index=True)
                    _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, cat, None, df_unif_asig['porciones_asignadas'].sum())
                    print(f"DEBUG: Intentando gráfico PASO 2 para {cat}. Datos df_unif_asig: {'NO VACÍO' if not df_unif_asig.empty else 'VACÍO'}")
                    try:
                        df_plot_p2_nc = df_unif_asig.copy()
                        if not df_plot_p2_nc.empty and 'Fecha' in df_plot_p2_nc.columns and 'unidades_asignadas' in df_plot_p2_nc.columns and 'source' in df_plot_p2_nc.columns:
                            df_plot_p2_nc['Fecha_dt'] = pd.to_datetime(df_plot_p2_nc['Fecha'], format='%d-%m-%Y')
                            pivot_p2_nc = df_plot_p2_nc.pivot_table(index='Fecha_dt', columns=['source', 'Glosa SKU'], values='unidades_asignadas', aggfunc='sum', fill_value=0)
                            if not pivot_p2_nc.empty:
                                '''
                                color_map_p1_nc = None
                                if 'pivot_p1_nc' in locals() and not pivot_p1_nc.empty:
                                     color_map_p1_nc = {label: f'C{i}' for i, label in enumerate(pivot_p1_nc.columns)}
                                fig2_nc, ax2_nc = plt.subplots(figsize=(14, 7))
                                sources = pivot_p2_nc.columns.get_level_values('source').unique()
                                glosas = pivot_p2_nc.columns.get_level_values('Glosa SKU').unique()
                                n_sources = len(sources)
                                bar_width = 0.8 / n_sources
                                index_plt = np.arange(len(pivot_p2_nc.index))
                                for i, source_val in enumerate(sources):
                                    bottom = np.zeros(len(pivot_p2_nc.index))
                                    x_pos = index_plt - (bar_width * (n_sources - 1) / 2) + i * bar_width
                                    for j, glosa in enumerate(glosas):
                                        if (source_val, glosa) in pivot_p2_nc.columns:
                                            values = pivot_p2_nc[(source_val, glosa)].values
                                            color = color_map_p1_nc.get(glosa) if color_map_p1_nc else f'C{j}'
                                            label = f"{glosa} ({source_val})" if i == 0 and j < 10 else ""
                                            ax2_nc.bar(x_pos, values, bar_width, label=label, bottom=bottom, color=color)
                                            bottom += values
                                ax2_nc.set_title(f'PASO 2: Asignación Unificada - Unidades por Día, SKU y Origen ({cat})')
                                ax2_nc.set_xlabel("Fecha")
                                ax2_nc.set_ylabel("Unidades Asignadas")
                                ax2_nc.set_xticks(index_plt)
                                ax2_nc.set_xticklabels(pivot_p2_nc.index.strftime('%d-%m-%Y'), rotation=45, ha="right")
                                handles, labels_plt = ax2_nc.get_legend_handles_labels()
                                unique_labels_p2 = {}
                                for handle, label_text in zip(handles, labels_plt):
                                     if label_text and label_text.split(' (')[0] not in unique_labels_p2 : unique_labels_p2[label_text.split(' (')[0]] = handle
                                ax2_nc.legend(unique_labels_p2.values(), unique_labels_p2.keys(), title='Glosa SKU', bbox_to_anchor=(1.05, 1), loc='upper left')
                                # plt.tight_layout()
                                # plt.show()
                                '''
                                fig, ax = plt.subplots(figsize=(14, 7))
                                pivot_p2_nc.plot(kind='bar', stacked=True, ax=ax)
                                ax.set_title(f'PASO 2: Asignación Unificada - Unidades por Día, SKU y Origen ({cat})')
                                ax.set_xlabel("Fecha"); ax.set_ylabel("Unidades Asignadas")
                                plt.xticks(rotation=45, ha="right"); ax.legend(title='Producto (Origen)', bbox_to_anchor=(1.05, 1), loc='upper left')
                                guardar_grafico(fig, f"PASO2_Asignacion_Unificada_{cat}")
                    except Exception as e_plot:
                        print(f"Advertencia: No se pudo generar el gráfico para el Paso 2: {e_plot}")
                else: print(f"No se realizaron asignaciones unificadas para {cat}.")
                if not df_unif_falt.empty: print(f"\nFaltantes DIARIOS después del Paso 2 para {cat}:\n{df_unif_falt[['Fecha', 'porciones_faltantes']].round(2).to_string(index=False)}")
                else: print(f"No hubo faltantes después del Paso 2 para {cat}.")

                print("\n--- PASO 2.1: Post-Procesamiento para Cubrir Faltante TOTAL ---")
                df_post_asig, falt_final_num, log_p2_1 = pd.DataFrame(), 0.0, []
                if not df_unif_falt.empty and df_unif_falt['porciones_faltantes'].sum() > TOLERANCE:
                    df_post_asig, falt_final_num, log_p2_1 = post_procesar_faltantes_total(df_unif_falt, inv_all_mod, fecha_retiro_dt, num_dias, dem_cat, prioridad_maxima, sellos_excluidos)
                    omitted_log_consolidado.extend(log_p2_1)
                    if not df_post_asig.empty:
                        df_asignaciones_paso2_1_total_nc = pd.concat([df_asignaciones_paso2_1_total_nc, df_post_asig], ignore_index=True)
                        print(f"Asignaciones en Post-Proceso para {cat}:\n{df_post_asig.round({'porciones_asignadas': 2}).to_string(index=False)}")
                        df_propuesta_total_warehouse_final = pd.concat([df_propuesta_total_warehouse_final, df_post_asig[df_post_asig['source'] == 'warehouse']], ignore_index=True)
                        _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, cat, None, df_post_asig['porciones_asignadas'].sum())
                    else: print(f"No se realizaron asignaciones adicionales en Post-Proceso para {cat}.")
                else: print(f"No hubo faltantes del Paso 2 para post-procesar para {cat}.")
                if falt_final_num > TOLERANCE: print(f"\nFaltante TOTAL FINAL después del Paso 2.1 para {cat}: {falt_final_num:.2f} porciones")
                else: print(f"\nNo quedaron faltantes después del Paso 2.1 para {cat}.")

                print(f"DEBUG: Intentando gráfico PASO 2.1 para {cat}. Datos df_unif_falt: {'NO VACÍO' if not df_unif_falt.empty else 'VACÍO'}")
                df_faltantes_grafico = df_unif_falt.copy()
                if not df_faltantes_grafico.empty and df_faltantes_grafico['porciones_faltantes'].sum() > TOLERANCE:
                    try:
                        df_plot_p2_1_nc = df_faltantes_grafico
                        if not df_plot_p2_1_nc.empty and 'Fecha' in df_plot_p2_1_nc.columns :
                            df_plot_p2_1_nc['Fecha_dt'] = pd.to_datetime(df_plot_p2_1_nc['Fecha'], format='%d-%m-%Y')
                            df_plot_p2_1_nc = df_plot_p2_1_nc.sort_values('Fecha_dt')
                            if not df_plot_p2_1_nc.empty:
                                 '''
                                 fig3_nc, ax3_nc = plt.subplots(figsize=(12, 6))
                                 ax3_nc.bar(df_plot_p2_1_nc['Fecha_dt'], df_plot_p2_1_nc['porciones_faltantes'])
                                 ax3_nc.set_title(f'PASO 2.1: Faltantes Diarios ANTES de Post-Proceso ({cat})')
                                 ax3_nc.set_xlabel("Fecha")
                                 ax3_nc.set_ylabel("Porciones Faltantes")
                                 ax3_nc.tick_params(axis='x', rotation=45)
                                 ax3_nc.xaxis.set_major_formatter(mdates.DateFormatter('%d-%m-%Y'))
                                 plt.tight_layout()
                                 plt.show()
                                 '''
                                 fig, ax = plt.subplots(figsize=(12, 6))
                                 ax.bar(df_plot_p2_1_nc['Fecha_dt'], df_plot_p2_1_nc['porciones_faltantes'])
                                 ax.set_title(f'PASO 2.1: Faltantes Diarios ANTES de Post-Proceso ({cat})')
                                 ax.set_xlabel("Fecha"); ax.set_ylabel("Porciones Faltantes")
                                 ax.tick_params(axis='x', rotation=45)
                                 ax.xaxis.set_major_formatter(mdates.DateFormatter('%d-%m-%Y'))
                                 guardar_grafico(fig, f"PASO2.1_Faltantes_Antes_{cat}")
                    except Exception as e_plot:
                        print(f"Advertencia: No se pudo generar el gráfico de faltantes para el Paso 2.1: {e_plot}")

                print(f"\n==================== Fin Categoría: {cat} ====================")

            print("\n--- PASO 3: Consumo Primer Día (Consolidado - Todas las Categorías) ---")
            df_consumo_consolidado_nc = pd.concat([df_asignaciones_paso2_total_nc, df_asignaciones_paso2_1_total_nc], ignore_index=True)
            if not df_consumo_consolidado_nc.empty:
                if 'dia' in df_consumo_consolidado_nc.columns:
                    df_consumo_dia0_nc = df_consumo_consolidado_nc[df_consumo_consolidado_nc['dia'] == 0].copy()
                    if not df_consumo_dia0_nc.empty:
                        df_consumo_display_paso3_nc = df_consumo_dia0_nc.groupby(
                             ['SKU', 'Glosa SKU', 'Categoria', 'Embalaje', 'Divisible', 'Es unidad', 'source', 'Fecha Vencimiento Original', 'Prioridad', 'Sellos'],
                             as_index=False, dropna=False
                         ).agg(
                             porciones_asignadas=('porciones_asignadas', 'sum'),
                             unidades_asignadas=('unidades_asignadas', 'sum')
                         )
                        consumo_cols_paso3_nc = ["SKU", "Glosa SKU", "Categoria", "unidades_asignadas", "porciones_asignadas", "Fecha Vencimiento Original", "Prioridad", "Sellos", "Embalaje", "Divisible", "Es unidad", "source"]
                        df_consumo_display_paso3_nc = df_consumo_display_paso3_nc.rename(columns={"unidades_asignadas": "Unidades", "porciones_asignadas": "Porciones"})
                        df_consumo_display_paso3_nc = df_consumo_display_paso3_nc[[col for col in consumo_cols_paso3_nc if col in df_consumo_display_paso3_nc.columns]]
                        print(f"Consumo total estimado del primer día ({fecha_retiro_dt.strftime('%d-%m-%Y')}):")
                        print(df_consumo_display_paso3_nc.round({'Porciones': 2}).to_string(index=False))
                    else: print(f"No hubo asignaciones consolidadas para el primer día ({fecha_retiro_dt.strftime('%d-%m-%Y')}) (Paso 3).")
                else: print("Error: Falta la columna 'dia' en las asignaciones consolidadas para el Paso 3.")
            else: print("No hubo asignaciones en Paso 2 o 2.1 para calcular el consumo consolidado del primer día (Paso 3).")

            print("\n--- PASO 4: Propuesta (Agrupación Warehouse de Pasos 2 y 2.1) ---")
            if not df_propuesta_total_warehouse_final.empty:
                df_propuesta_wh = df_propuesta_total_warehouse_final.copy()
                df_propuesta_wh['porciones_asignadas'] = pd.to_numeric(df_propuesta_wh['porciones_asignadas'], errors='coerce').fillna(0)
                df_propuesta_wh['unidades_asignadas'] = pd.to_numeric(df_propuesta_wh['unidades_asignadas'], errors='coerce').fillna(0).astype(int)
                if 'Fecha Vencimiento Original' in df_propuesta_wh.columns:
                     df_propuesta_wh['Fecha Vencimiento Original_dt'] = pd.to_datetime(df_propuesta_wh['Fecha Vencimiento Original'], format='%d-%m-%Y', errors='coerce')
                else: df_propuesta_wh['Fecha Vencimiento Original_dt'] = pd.NaT
                df_propuesta_agrupada = df_propuesta_wh.groupby(['Guia', 'SKU'], as_index=False).agg(
                    **{'Categoria': pd.NamedAgg(column='Categoria', aggfunc='first'), 'Glosa SKU': pd.NamedAgg(column='Glosa SKU', aggfunc='first'), 'porciones_asignadas': pd.NamedAgg(column='porciones_asignadas', aggfunc='sum'), 'unidades_asignadas': pd.NamedAgg(column='unidades_asignadas', aggfunc='sum'), 'Fecha Vencimiento Original_dt': pd.NamedAgg(column='Fecha Vencimiento Original_dt', aggfunc='min'), 'Prioridad': pd.NamedAgg(column='Prioridad', aggfunc='first'), 'Sellos': pd.NamedAgg(column='Sellos', aggfunc='first'), 'Embalaje': pd.NamedAgg(column='Embalaje', aggfunc='first'), 'Divisible': pd.NamedAgg(column='Divisible', aggfunc='first'), 'Es unidad': pd.NamedAgg(column='Es unidad', aggfunc='first'), 'source': pd.NamedAgg(column='source', aggfunc='first')}
                )
                if 'Fecha Vencimiento Original_dt' in df_propuesta_agrupada.columns:
                    df_propuesta_agrupada['Fecha Vencimiento Original'] = df_propuesta_agrupada['Fecha Vencimiento Original_dt'].dt.strftime('%d-%m-%Y')
                    df_propuesta_ordenada = df_propuesta_agrupada.sort_values(by=['Categoria', 'Fecha Vencimiento Original_dt'], ascending=[True, True])
                else:
                     df_propuesta_ordenada = df_propuesta_agrupada.sort_values(by=['Categoria'], ascending=[True])
                cols_propuesta_final = ["Categoria", "Guia", "SKU", "Glosa SKU", "porciones_asignadas", "unidades_asignadas", "Fecha Vencimiento Original", "Prioridad", "Sellos", "Embalaje", "Divisible", "Es unidad", "source"]
                cols_existentes = [col for col in cols_propuesta_final if col in df_propuesta_ordenada.columns]
                df_propuesta_final_display = df_propuesta_ordenada[cols_existentes]
                print("Propuesta consolidada de asignaciones desde Warehouse:")
                print(df_propuesta_final_display.round({'porciones_asignadas': 2}).to_string(index=False))

                if not df_propuesta_total_warehouse_final.empty:
                    print("\n--- Propuesta resumida de asignación. ---")
                    df_resumen = df_propuesta_total_warehouse_final.copy()
                    df_resumen['Fecha Vencimiento Original_dt'] = pd.to_datetime(df_resumen['Fecha Vencimiento Original'], format='%d-%m-%Y', errors='coerce')
                    df_resumen_agrupado = df_resumen.groupby(['Categoria', 'Glosa SKU'], as_index=False).agg(
                        unidades_asignadas=('unidades_asignadas', 'sum'),
                        Fecha_Vencimiento_Mas_Cercana=('Fecha Vencimiento Original_dt', 'min')
                    )
                    if 'Fecha_Vencimiento_Mas_Cercana' in df_resumen_agrupado.columns:
                        df_resumen_agrupado['Fecha Vencimiento Original'] = df_resumen_agrupado['Fecha_Vencimiento_Mas_Cercana'].dt.strftime('%d-%m-%Y')
                    cols_resumen_display = ['Categoria', 'Glosa SKU', 'unidades_asignadas', 'Fecha Vencimiento Original']
                    print(df_resumen_agrupado[[col for col in cols_resumen_display if col in df_resumen_agrupado.columns]].to_string(index=False))
            else:
                print("No se generaron asignaciones desde Warehouse en los pasos 2 o 2.1 para mostrar en la propuesta.")
        
        _imprimir_resumen_requerimientos(resumen_demanda_vs_asignacion)

    elif flujo_seleccionado_str == "2":
        print("\n--- INICIO FLUJO RETIRO DIRECTO EN TIENDAS (RDT) ---")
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
            inventario_rdt_completo, # Pasa el inventario RDT desde la BD
            distancia_max_usuario, 
            df_center_description, 
            demanda_porciones_data, 
            sku_a_porciones_equivalentes, 
            datetime.combine(date.today(), datetime.min.time()),
            omitted_log_consolidado,
            ct_inventario_general
        )

     # --- MANEJO FINAL DEL LOG DE OMISIONES ---
    # print("\n--- Gestión del Log de Omisiones ---")
    # if omitted_log_consolidado:
    #     df_omitted_consolidado = pd.DataFrame(omitted_log_consolidado)
    #     cols_log_display = ["Paso", "Fecha Consumo", "SKU", "Guia", "Source", "Fecha Vencimiento Original", "Razon Omision"]
    #     cols_log_existentes = [col for col in cols_log_display if col in df_omitted_consolidado.columns]

    #     print(f"Se registraron {len(df_omitted_consolidado)} eventos de omisión.")
    #     while True:
    #         choice = input("¿Desea (1) Mostrar el log en pantalla o (2) Exportar a archivo TXT? (1/2, Enter para omitir): ")
    #         if choice == '1':
    #             print("\n--- Log de Omisiones Detallado ---")
    #             print("(Puede estar truncado en Colab si es muy largo)")
    #             if not df_omitted_consolidado.empty and cols_log_existentes:
    #                 print(df_omitted_consolidado[cols_log_existentes].to_string(index=False))
    #             elif not df_omitted_consolidado.empty:
    #                  print(df_omitted_consolidado.to_string(index=False))
    #             else:
    #                 print("El log de omisiones está vacío.")
    #             break
    #         elif choice == '2':
    #             log_filename = "log_omisiones.txt"
    #             try:
    #                 with open(log_filename, "w", encoding="utf-8") as f:
    #                     f.write(df_omitted_consolidado.to_string())
    #                 print(f"Log de omisiones exportado a '{log_filename}'.")
    #                 '''
    #                 try:
    #                     from google.colab import files
    #                     files.download(log_filename)
    #                 except ImportError:
    #                     print(" (Para descargar en Colab, ejecute este notebook en Google Colaboratory)")
    #                 '''    
    #             except Exception as e_export:
    #                 print(f"Error al exportar el log: {e_export}")
    #             break
    #         elif not choice:
    #             print("Visualización/exportación del log omitida.")
    #             break
    #         else:
    #             print("Opción no válida. Intente de nuevo.")
    # else:
    #     print("No se registraron omisiones durante la asignación.")

    print("\nProceso de asignación completado.")
    print(f"DEBUG: result_offer_id antes de retornar: {result_offer_id}")
    return result_offer_id