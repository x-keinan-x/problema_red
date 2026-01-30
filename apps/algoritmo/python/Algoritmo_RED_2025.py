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

import pandas as pd
import warnings
from dotenv import load_dotenv

from utils import (
    get_db_credentials_from_env,
    limpiar_directorio_graficos,
    proceso_log_omisiones,
)

from rdt_algorithm import rdt_algorithm

from warehouse_algorithm import warehouse_algorithm

from main_hybrid_db import main_hybrid_db

from data_load import load_data_from_db, load_data_from_excel, load_data_from_db_rdt

load_dotenv()

# Para Colab, si se necesita explícitamente:
# import pyodbc
# from google.colab import userdata
# from google.colab import files

# Desactivar la advertencia de Data Validation en openpyxl
warnings.filterwarnings("ignore", category=UserWarning, module='openpyxl')
# Suprimir SettingWithCopyWarning temporalmente si es muy persistente, aunque es mejor corregir la causa
pd.options.mode.chained_assignment = None # Descomentar con precaución

# --- MAIN ---
def main(center_id=None, request_id=None, db_credentials=None, usar_bd=True, flujo=None, tipo=None, fecha_retiro=None, dias_cobertura=None, distancia_max_rdt=None, offeror_store_id=None, is_simulation=False, simulation_id=None, warehouse_inventory_item_ids=None):
    """
    Función principal del algoritmo.
    
    Args:
        center_id: UUID del centro a procesar (requerido si usar_bd=True y no se pasa request_id)
        request_id: UUID de la solicitud de suministro (center_supply_request) - si se pasa, se obtiene center_id desde la request
        db_credentials: Diccionario con credenciales de BD {'user', 'password', 'host', 'port', 'dbname'}
        usar_bd: Si True, carga datos desde BD usando queries SQL. Si False, usa Excel (comportamiento original)
        flujo: "bodega" o "rdt" (opcional, si no se pasa pide input)
        tipo: "FOOD" para alimentos, "NON_FOOD" para no alimentos, None para ambos (opcional)
        fecha_retiro: String en formato "dd-mm-yyyy" (opcional, si no se pasa usa hoy)
        dias_cobertura: Número de días de cobertura (opcional, si no se pasa usa 10)
        distancia_max_rdt: Distancia máxima para RDT en km (opcional, si no se pasa usa 100)
    
    Returns:
        offer_id: UUID de la oferta creada, o None si no se creó ninguna propuesta
    """
    # --- Configuración Inicial ---
    limpiar_directorio_graficos()
    ruta_base_drive = os.path.dirname(os.path.abspath(__file__))   # .../python
    ruta_queries = os.path.join(ruta_base_drive, '..', 'queries')
    ruta_queries = os.path.abspath(ruta_queries)

    archivo = None
    
    result_offer_id = None

    if usar_bd:
        (
            df_center_description,
            df_demand_daily,
            demanda_porciones_data,
            id_a_categoria_map,
            sku_a_porciones_equivalentes,
            sku_a_categoria_id_map,
            wh_completo,
            ct_inventario_general,
            pantry_inventario_general,
        ) = load_data_from_db(
            center_id=center_id,
            db_credentials=db_credentials,
            ruta_queries=ruta_queries,
            offeror_store_id=offeror_store_id,
            is_simulation=is_simulation,
            warehouse_inventory_item_ids=warehouse_inventory_item_ids,
            tipo=tipo,
        )

    else:
        (
            df_center_description,
            df_demand_daily,
            demanda_porciones_data,
            id_a_categoria_map,
            sku_a_porciones_equivalentes,
            sku_a_categoria_id_map,
            wh_completo,
            ct_inventario_general,
            pantry_inventario_general,
        ) = load_data_from_excel(
            ruta_base_drive,
        )


    # --- Selección de Flujo ---
    print("\nCentros disponibles (para referencia):")
    if 'df_center_description' in locals() and not df_center_description.empty: 
        print(df_center_description[["Nombre", "Beneficiarios", "Prioridad", "Sellos", "Canasta", "Despensa Social", "Distancia"]].fillna('').to_string(index=False))
    
    if flujo:
        if flujo.lower() in ["bodega", "1"]:
            flujo_seleccionado_str = "1"
        elif flujo.lower() in ["rdt", "2"]:
            flujo_seleccionado_str = "2"
        else:
            print(f"Error: Flujo '{flujo}' no válido. Debe ser 'bodega' o 'rdt'.")
            return
    else:
        while True:
            flujo_seleccionado_str = input("\nPor favor, ingrese el flujo a simular: (1) Flujo Bodega / (2) Flujo RDT: ")
            if flujo_seleccionado_str in ["1", "2"]:
                break
            print("Opción no válida. Por favor, ingrese 1 o 2.")

    omitted_log_consolidado = [] 

    if flujo_seleccionado_str == "1":
        result_offer_id = warehouse_algorithm(
            df_center_description=df_center_description,
            pantry_inventario_general=pantry_inventario_general,
            ct_inventario_general=ct_inventario_general,
            archivo=archivo,
            demanda_porciones_data=demanda_porciones_data,
            wh_completo=wh_completo,
            ruta_queries=ruta_queries,
            center_id=center_id,
            request_id=request_id,
            db_credentials=db_credentials,
            usar_bd=usar_bd,
            fecha_retiro=fecha_retiro,
            dias_cobertura=dias_cobertura,
            is_simulation=is_simulation,
            simulation_id=simulation_id,
        )

    elif flujo_seleccionado_str == "2":
        rdt_algorithm(
            archivo=archivo,
            sku_a_porciones_equivalentes=sku_a_porciones_equivalentes,
            id_a_categoria_map=id_a_categoria_map,
            sku_a_categoria_id_map=sku_a_categoria_id_map,
            df_center_description=df_center_description,
            demanda_porciones_data=demanda_porciones_data,
            omitted_log_consolidado=omitted_log_consolidado,
            ct_inventario_general=ct_inventario_general,
            usar_bd=usar_bd,
            distancia_max_rdt=distancia_max_rdt,
        )

    
    proceso_log_omisiones(omitted_log_consolidado)

    print("\nProceso de asignación completado.")
    print(f"DEBUG: result_offer_id antes de retornar: {result_offer_id}")
    return result_offer_id

def main_rdt(db_credentials=None, usar_bd=True, tipo=None, distancia_max_rdt=None, offeror_store_id=None):
    """
    Función principal del algoritmo.
    
    Args:
        center_id: UUID del centro a procesar (requerido si usar_bd=True y no se pasa request_id)
        request_id: UUID de la solicitud de suministro (center_supply_request) - si se pasa, se obtiene center_id desde la request
        db_credentials: Diccionario con credenciales de BD {'user', 'password', 'host', 'port', 'dbname'}
        usar_bd: Si True, carga datos desde BD usando queries SQL. Si False, usa Excel (comportamiento original)
        flujo: "bodega" o "rdt" (opcional, si no se pasa pide input)
        tipo: "FOOD" para alimentos, "NON_FOOD" para no alimentos, None para ambos (opcional)
        fecha_retiro: String en formato "dd-mm-yyyy" (opcional, si no se pasa usa hoy)
        dias_cobertura: Número de días de cobertura (opcional, si no se pasa usa 10)
        distancia_max_rdt: Distancia máxima para RDT en km (opcional, si no se pasa usa 100)
    
    Returns:
        offer_id: UUID de la oferta creada, o None si no se creó ninguna propuesta
    """
    # --- Configuración Inicial ---
    limpiar_directorio_graficos()
    ruta_base_drive = os.path.dirname(os.path.abspath(__file__))   # .../python
    ruta_queries = os.path.join(ruta_base_drive, '..', 'queries')
    ruta_queries = os.path.abspath(ruta_queries)
    
    result_offer_id = None

    if usar_bd:
        (
            df_center_description,
            inventario_rdt_completo,
        ) = load_data_from_db_rdt(
            db_credentials=db_credentials,
            ruta_queries=ruta_queries,
            offeror_store_id=offeror_store_id,
            tipo=tipo,
        )

    # --- Selección de Flujo ---
    print("\nCentros disponibles (para referencia):")
    if 'df_center_description' in locals() and not df_center_description.empty: 
        print(df_center_description[["Nombre", "Beneficiarios", "Prioridad", "Sellos", "Canasta", "Despensa Social", "Distancia"]].fillna('').to_string(index=False))
    
    omitted_log_consolidado = [] 

    rdt_algorithm(
        inventario_rdt_completo=inventario_rdt_completo,
        df_center_description=df_center_description,
        omitted_log_consolidado=omitted_log_consolidado,
        distancia_max_rdt=distancia_max_rdt,
        db_credentials=db_credentials,
        ruta_queries=ruta_queries,
        tipo=tipo
    )
    
    proceso_log_omisiones(omitted_log_consolidado)

    print("\nProceso de asignación completado.")
    print(f"DEBUG: result_offer_id antes de retornar: {result_offer_id}")
    return result_offer_id

if __name__ == "__main__":
    # --- Selector de modo de ejecución ---
    print("Seleccione el modo de ejecución:")
    print("1: Desde archivo Excel (main)")
    print("2: Desde base de datos QA - Warehouse y RDT (main_hybrid_db)")
    print("3: Desde base de datos - Todas las queries SQL (main con BD)")
    
    modo = ""
    while modo not in ["1", "2", "3"]:
        modo = input("Ingrese su opción (1, 2 o 3): ")

    if modo == '1':
        print("\nEjecutando en modo ARCHIVO EXCEL...")
        main(usar_bd=False) # Llama a la función main original que lee todo de Excel
    elif modo == '2':
        print("\nEjecutando en modo HÍBRIDO (BD + Excel)...")
        main_hybrid_db() # Llama a la nueva función
    elif modo == '3':
        print("\nEjecutando en modo BASE DE DATOS (queries SQL)...")
        center_id = input("Ingrese el ID del centro (UUID): ").strip()
        if not center_id:
            print("Error: Se requiere un center_id para usar el modo BD.")
            exit(1)
        try:
            db_credentials = get_db_credentials_from_env()
        except ValueError as e:
            print(f"Error: {e}")
            exit(1)
        main(center_id=center_id, db_credentials=db_credentials, usar_bd=True)
    else:
        print("Opción no válida.")
