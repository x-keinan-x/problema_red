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
from zoneinfo import ZoneInfo
import matplotlib.pyplot as plt
import matplotlib.dates as mdates
import numpy as np

from utils import (
    TOLERANCE,
    get_day_names,
    leer_roster,
    expandir_demanda_semanal,
    asignar_dia_a_dia,
    post_procesar_faltantes_total,
    registrar_propuesta_warehouse_en_bd,
    guardar_grafico,
    _lote_coincide_con_tupla,
    _actualizar_skus_completamente_asignados,
    _obtener_tuplas_ordenadas_por_assignment,
    _inicializar_resumen_demanda,
    _registrar_porciones_asignadas,
    _imprimir_resumen_requerimientos,
    registrar_propuesta_simulation_en_bd,
)

def warehouse_algorithm(df_center_description, pantry_inventario_general, ct_inventario_general, archivo, demanda_porciones_data, wh_completo, ruta_queries, center_id=None, request_id=None, db_credentials=None, usar_bd=True, fecha_retiro=None, dias_cobertura=None, is_simulation=False, simulation_id=None):
    omitted_log_consolidado = [] 
    print("\n--- INICIO FLUJO BODEGA ---")
    
    if usar_bd:
        # Si se usa BD, el center_id ya está definido y df_center_description tiene solo un centro
        if df_center_description.empty:
            print(f"Error: No se encontró información para el centro '{center_id}'.")
            return
        centro_info = df_center_description.iloc[0]
        centro_seleccionado = centro_info["Nombre"]
        print(f"Procesando centro: {centro_seleccionado} (ID: {center_id})")
    else:
        # Comportamiento original: seleccionar centro por nombre
        centro_seleccionado_input = input(f"\nPor favor, ingrese el nombre del centro (ej. 'Centro 1114'): ") or "Centro 1114"
        centro_seleccionado = centro_seleccionado_input
        try:
            centro_seleccionado = int(centro_seleccionado_input)
        except ValueError:
            centro_seleccionado = centro_seleccionado_input

        centro_info_df = df_center_description[df_center_description["Nombre"] == centro_seleccionado]
        if centro_info_df.empty:
            print(f"Error: No se encontró información para el centro '{centro_seleccionado}'.")
            return
        centro_info = centro_info_df.iloc[0]

    if fecha_retiro:
        fecha_retiro_str = fecha_retiro
    else:
        fecha_retiro_str = input(f"Por favor, ingrese la fecha de retiro (dd-mm-yyyy) (hoy por defecto): ") or datetime.today().strftime("%d-%m-%Y")
    
    if dias_cobertura is not None:
        num_dias = int(dias_cobertura)
    else:
        try:
            num_dias_str = input(f"Por favor, ingrese el número de días de cobertura (por defecto 10): ") or "10"
            num_dias = int(num_dias_str)
        except ValueError:
            print("Error: El número de días debe ser un entero.")
            return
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
        if usar_bd:
            print("Advertencia: Roster no disponible en modo BD, se desactiva Canasta.")
            canasta_status = 0
        else:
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
    claves_resumen = {str(cat).strip().upper() for cat in categorias_a_procesar_filtradas}
    resumen_demanda_vs_asignacion = _inicializar_resumen_demanda(demanda_porciones_data, fecha_retiro_dt, num_dias, claves_resumen)
    claves_resumen = {str(cat).strip().upper() for cat in categorias_a_procesar_filtradas}
    resumen_demanda_vs_asignacion = _inicializar_resumen_demanda(demanda_porciones_data, fecha_retiro_dt, num_dias, claves_resumen)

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
                    _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, cat, None, df_unif_asig['porciones_asignadas'].sum())
                    _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, cat, None, df_unif_asig['porciones_asignadas'].sum())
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
                        _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, cat, None, df_post_asig['porciones_asignadas'].sum())
                        _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, cat, None, df_post_asig['porciones_asignadas'].sum())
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
        # df_propuesta_total_warehouse_final = pd.DataFrame() # Ya está definida arriba, la reutilizamos

        skus_completamente_asignados_global = set()
        inventario_global_map = {l['lote_id']: l['porciones_disponibles'] for l in wh_completo + ct_completo}
        tuplas_ordenadas = _obtener_tuplas_ordenadas_por_assignment(demanda_porciones_data)
        
        for tupla_key, categoria, tipo_comida, assignment_order, data_dem_tupla in tuplas_ordenadas:
            tupla_key_para_filtro = categoria if tipo_comida is None else tupla_key
            if tupla_key_para_filtro not in categorias_a_procesar_filtradas:
                continue
            
            etiqueta_tupla = f"{categoria}"
            if tipo_comida is not None:
                etiqueta_tupla = f"{categoria} - {tipo_comida}"
            print(f"\n==================== Tupla (Orden {assignment_order}): {etiqueta_tupla} ====================")
            
            patt = data_dem_tupla["pattern"]
            cat_equivalente = data_dem_tupla.get("equivalente")
            try:
                dem_cat = expandir_demanda_semanal(patt, fecha_retiro_dt, num_dias)
                print(f"Demanda diaria (porciones): {list(map(lambda x: int(round(x)), dem_cat))}")
            except Exception as e: print(f"Error calculando demanda para tupla {etiqueta_tupla}: {e}"); continue

            ct_cat_actual = []
            for l in ct_completo:
                if _lote_coincide_con_tupla(l, categoria, tipo_comida):
                    lote_id = l.get("lote_id")
                    porciones_disp_global = inventario_global_map.get(lote_id, 0)
                    if porciones_disp_global > TOLERANCE:
                        l_copy = l.copy()
                        l_copy["porciones_disponibles"] = porciones_disp_global
                        ppu = l_copy.get("porciones_por_unidad", 0)
                        if ppu > TOLERANCE:
                            l_copy["unidades_disponibles_orig"] = math.floor(porciones_disp_global / ppu)
                        else:
                            l_copy["unidades_disponibles_orig"] = l_copy.get("unidades_disponibles_orig", 0)
                        ct_cat_actual.append(l_copy)
            
            wh_cat_principal_actual = []
            for l in wh_completo:
                if _lote_coincide_con_tupla(l, categoria, tipo_comida):
                    lote_id = l.get("lote_id")
                    porciones_disp_global = inventario_global_map.get(lote_id, 0)
                    if porciones_disp_global > TOLERANCE:
                        l_copy = l.copy()
                        l_copy["porciones_disponibles"] = porciones_disp_global
                        ppu = l_copy.get("porciones_por_unidad", 0)
                        if ppu > TOLERANCE:
                            l_copy["unidades_disponibles_orig"] = math.floor(porciones_disp_global / ppu)
                        else:
                            l_copy["unidades_disponibles_orig"] = l_copy.get("unidades_disponibles_orig", 0)
                        wh_cat_principal_actual.append(l_copy)
            
            wh_cat_equivalente_actual = []
            if cat_equivalente and cat_equivalente != categoria and es_despensa_social:
                for l in wh_completo:
                    if _lote_coincide_con_tupla(l, cat_equivalente, tipo_comida):
                        lote_id = l.get("lote_id")
                        porciones_disp_global = inventario_global_map.get(lote_id, 0)
                        if porciones_disp_global > TOLERANCE:
                            l_copy = l.copy()
                            l_copy["porciones_disponibles"] = porciones_disp_global
                            ppu = l_copy.get("porciones_por_unidad", 0)
                            if ppu > TOLERANCE:
                                l_copy["unidades_disponibles_orig"] = math.floor(porciones_disp_global / ppu)
                            else:
                                l_copy["unidades_disponibles_orig"] = l_copy.get("unidades_disponibles_orig", 0)
                            wh_cat_equivalente_actual.append(l_copy)

            print("\n--- PASO 1: Algoritmo Capacidad Consumo (Considera sólo inventario de Warehouse) ---")
            inv_paso1_actual = wh_cat_principal_actual.copy()
            if wh_cat_equivalente_actual: inv_paso1_actual.extend(wh_cat_equivalente_actual.copy())
            df_wh_asig_paso1, _, inv_paso1_work, log_p1 = asignar_dia_a_dia(inv_paso1_actual, dem_cat, fecha_retiro_dt, num_dias, prioridad_maxima, sellos_excluidos, etiqueta_tupla)
            omitted_log_consolidado.extend(log_p1)
            
            for lote_trabajo in inv_paso1_work:
                lote_id = lote_trabajo.get("lote_id")
                if lote_id:
                    inventario_global_map[lote_id] = lote_trabajo.get("porciones_disponibles", 0)
            
            _actualizar_skus_completamente_asignados(inv_paso1_work, skus_completamente_asignados_global)
            
            if not df_wh_asig_paso1.empty:
                print(f"Asignaciones posibles solo desde Warehouse para {etiqueta_tupla} (incl. equivalentes):")
                print(df_wh_asig_paso1.round({'porciones_asignadas': 2}).to_string(index=False))
                print(f"DEBUG: Intentando gráfico PASO 1 para {etiqueta_tupla}. Datos df_wh_asig_paso1: {'NO VACÍO' if not df_wh_asig_paso1.empty else 'VACÍO'}")
                try:
                    df_plot_p1_nc = df_wh_asig_paso1.copy()
                    if not df_plot_p1_nc.empty and 'Fecha' in df_plot_p1_nc.columns and 'unidades_asignadas' in df_plot_p1_nc.columns:
                        df_plot_p1_nc['Fecha_dt'] = pd.to_datetime(df_plot_p1_nc['Fecha'], format='%d-%m-%Y')
                        pivot_p1_nc = df_plot_p1_nc.pivot_table(index='Fecha_dt', columns='Glosa SKU', values='unidades_asignadas', aggfunc='sum', fill_value=0)
                        if not pivot_p1_nc.empty:
                            '''
                            fig1_nc, ax1_nc = plt.subplots(figsize=(12, 6))
                            pivot_p1_nc.plot(kind='bar', stacked=True, ax=ax1_nc)
                            ax1_nc.set_title(f'PASO 1: Capacidad WH - Unidades Asignadas por Día y SKU ({etiqueta_tupla})')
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
                            ax.set_title(f'PASO 1: Capacidad WH - Unidades Asignadas por Día y SKU ({etiqueta_tupla})')
                            ax.set_xlabel("Fecha"); ax.set_ylabel("Unidades Asignadas")
                            plt.xticks(rotation=45, ha="right"); ax.legend(title='Glosa SKU', bbox_to_anchor=(1.05, 1), loc='upper left')
                            nombre_archivo_sanitizado = etiqueta_tupla.replace(' ', '_').replace('-', '_')
                            guardar_grafico(fig, f"PASO1_WH_Capacidad_{nombre_archivo_sanitizado}")                                
                except Exception as e_plot:
                    print(f"Advertencia: No se pudo generar el gráfico para el Paso 1: {e_plot}")
            else: print(f"No se realizaron asignaciones posibles solo desde Warehouse para {etiqueta_tupla}.")

            print("\n--- PASO 2: Algoritmo de Asignación (Considera inventarios unificados WH + Centro/Pantry) ---")
            inv_all_cat_paso2 = ct_cat_actual.copy() + wh_cat_principal_actual.copy()
            if cat_equivalente and cat_equivalente != categoria and es_despensa_social:
                inv_all_cat_paso2.extend(wh_cat_equivalente_actual.copy())

            df_unif_asig, df_unif_falt, inv_all_mod, log_p2 = asignar_dia_a_dia(inv_all_cat_paso2, dem_cat, fecha_retiro_dt, num_dias, prioridad_maxima, sellos_excluidos, etiqueta_tupla)
            omitted_log_consolidado.extend(log_p2)
            
            for lote_trabajo in inv_all_mod:
                lote_id = lote_trabajo.get("lote_id")
                if lote_id:
                    inventario_global_map[lote_id] = lote_trabajo.get("porciones_disponibles", 0)
            
            _actualizar_skus_completamente_asignados(inv_all_mod, skus_completamente_asignados_global)
            
            if not df_unif_asig.empty:
                df_asignaciones_paso2_total_nc = pd.concat([df_asignaciones_paso2_total_nc, df_unif_asig], ignore_index=True)
                print(f"Asignaciones unificadas para {etiqueta_tupla}:")
                print(df_unif_asig.round({'porciones_asignadas': 2}).to_string(index=False))
                df_propuesta_total_warehouse_final = pd.concat([df_propuesta_total_warehouse_final, df_unif_asig[df_unif_asig['source'] == 'warehouse']], ignore_index=True)
                _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, categoria, tipo_comida, df_unif_asig['porciones_asignadas'].sum())
                print(f"DEBUG: Intentando gráfico PASO 2 para {etiqueta_tupla}. Datos df_unif_asig: {'NO VACÍO' if not df_unif_asig.empty else 'VACÍO'}")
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
                            ax2_nc.set_title(f'PASO 2: Asignación Unificada - Unidades por Día, SKU y Origen ({etiqueta_tupla})')
                            ax2_nc.set_xlabel("Fecha")
                            ax2_nc.set_ylabel("Unidades Asignadas")
                            ax2_nc.set_xticks(index_plt)
                            ax2_nc.set_xticklabels(pivot_p2_nc.index.strftime('%d-%m-%Y'), rotation=45, ha="right")
                            handles, labels_plt = ax2_nc.get_legend_handles_labels()
                            unique_labels_p2 = {}
                            for handle, label_text in zip(handles, labels_plt):
                                  if label_text and label_text.split(' (')[0] not in unique_labels_p2 : unique_labels_p2[label_text.split(' (')[0]] = handle
                            ax2_nc.legend(unique_labels_p2.values(), unique_labels_p2.keys(), title='Glosa SKU', bbox_to_anchor=(1.05, 1), loc='upper left')
                            plt.tight_layout()
                            plt.show()
                            '''                                
                            fig, ax = plt.subplots(figsize=(14, 7))
                            pivot_p2_nc.plot(kind='bar', stacked=True, ax=ax)
                            nombre_archivo_sanitizado_2 = etiqueta_tupla.replace(' ', '_').replace('-', '_')
                            ax.set_title(f'PASO 2: Asignación Unificada - Unidades por Día, SKU y Origen ({etiqueta_tupla})')
                            ax.set_xlabel("Fecha"); ax.set_ylabel("Unidades Asignadas")
                            plt.xticks(rotation=45, ha="right"); ax.legend(title='Producto (Origen)', bbox_to_anchor=(1.05, 1), loc='upper left')
                            guardar_grafico(fig, f"PASO2_Asignacion_Unificada_{nombre_archivo_sanitizado_2}")
                except Exception as e_plot:
                    print(f"Advertencia: No se pudo generar el gráfico para el Paso 2: {e_plot}")
            else: print(f"No se realizaron asignaciones unificadas para {etiqueta_tupla}.")
            if not df_unif_falt.empty: print(f"\nFaltantes DIARIOS después del Paso 2 para {etiqueta_tupla}:\n{df_unif_falt[['Fecha', 'porciones_faltantes']].round(2).to_string(index=False)}")
            else: print(f"No hubo faltantes después del Paso 2 para {etiqueta_tupla}.")

            print("\n--- PASO 2.1: Post-Procesamiento para Cubrir Faltante TOTAL ---")
            df_post_asig, falt_final_num, log_p2_1 = pd.DataFrame(), 0.0, []
            if not df_unif_falt.empty and df_unif_falt['porciones_faltantes'].sum() > TOLERANCE:
                df_post_asig, falt_final_num, log_p2_1 = post_procesar_faltantes_total(df_unif_falt, inv_all_mod, fecha_retiro_dt, num_dias, dem_cat, prioridad_maxima, sellos_excluidos)
                omitted_log_consolidado.extend(log_p2_1)
                
                _actualizar_skus_completamente_asignados(inv_all_mod, skus_completamente_asignados_global)
                
                if not df_post_asig.empty:
                    df_asignaciones_paso2_1_total_nc = pd.concat([df_asignaciones_paso2_1_total_nc, df_post_asig], ignore_index=True)
                    print(f"Asignaciones en Post-Proceso para {etiqueta_tupla}:\n{df_post_asig.round({'porciones_asignadas': 2}).to_string(index=False)}")
                    df_propuesta_total_warehouse_final = pd.concat([df_propuesta_total_warehouse_final, df_post_asig[df_post_asig['source'] == 'warehouse']], ignore_index=True)
                    _registrar_porciones_asignadas(resumen_demanda_vs_asignacion, categoria, tipo_comida, df_post_asig['porciones_asignadas'].sum())
                else: print(f"No se realizaron asignaciones adicionales en Post-Proceso para {etiqueta_tupla}.")
            else: print(f"No hubo faltantes del Paso 2 para post-procesar para {etiqueta_tupla}.")
            if falt_final_num > TOLERANCE: print(f"\nFaltante TOTAL FINAL después del Paso 2.1 para {etiqueta_tupla}: {falt_final_num:.2f} porciones")
            else: print(f"\nNo quedaron faltantes después del Paso 2.1 para {etiqueta_tupla}.")

            print(f"DEBUG: Intentando gráfico PASO 2.1 para {etiqueta_tupla}. Datos df_unif_falt: {'NO VACÍO' if not df_unif_falt.empty else 'VACÍO'}")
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
                              ax3_nc.set_title(f'PASO 2.1: Faltantes Diarios ANTES de Post-Proceso ({etiqueta_tupla})')
                              ax3_nc.set_xlabel("Fecha")
                              ax3_nc.set_ylabel("Porciones Faltantes")
                              ax3_nc.tick_params(axis='x', rotation=45)
                              ax3_nc.xaxis.set_major_formatter(mdates.DateFormatter('%d-%m-%Y'))
                              plt.tight_layout()
                              plt.show()
                              '''
                              fig, ax = plt.subplots(figsize=(12, 6))
                              ax.bar(df_plot_p2_1_nc['Fecha_dt'], df_plot_p2_1_nc['porciones_faltantes'])
                              nombre_archivo_sanitizado_2_1 = etiqueta_tupla.replace(' ', '_').replace('-', '_')
                              ax.set_title(f'PASO 2.1: Faltantes Diarios ANTES de Post-Proceso ({etiqueta_tupla})')
                              ax.set_xlabel("Fecha"); ax.set_ylabel("Porciones Faltantes")
                              ax.tick_params(axis='x', rotation=45)
                              ax.xaxis.set_major_formatter(mdates.DateFormatter('%d-%m-%Y'))
                              guardar_grafico(fig, f"PASO2.1_Faltantes_Antes_{nombre_archivo_sanitizado_2_1}")
                except Exception as e_plot:
                    print(f"Advertencia: No se pudo generar el gráfico de faltantes para el Paso 2.1: {e_plot}")

            print(f"\n==================== Fin Tupla: {etiqueta_tupla} ====================")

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

            if usar_bd and db_credentials and center_id and not df_propuesta_total_warehouse_final.empty:
                print("\n--- REGISTRANDO PROPUESTA EN BASE DE DATOS ---")
                try:
                    if is_simulation and simulation_id:
                        offer_id = registrar_propuesta_simulation_en_bd(
                            df_propuesta_total_warehouse_final,
                            center_id,
                            simulation_id,
                            db_credentials,
                            ruta_queries,
                            observations=f"Simulación {datetime.now().isoformat()}",
                            dias_cobertura=num_dias
                        )
                    else:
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
        else:
            print("No se generaron asignaciones desde Warehouse en los pasos 2 o 2.1 para mostrar en la propuesta.")

    _imprimir_resumen_requerimientos(resumen_demanda_vs_asignacion)
    

    return result_offer_id if 'result_offer_id' in locals() else None
