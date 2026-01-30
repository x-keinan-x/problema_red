import os
import sys

if os.getenv('MATPLOTLIB_BACKEND') == 'Agg':
    import matplotlib
    matplotlib.use('Agg')
elif not os.getenv('DISPLAY') and sys.platform != 'win32':
    import matplotlib
    matplotlib.use('Agg')

import pandas as pd
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from utils import (
    get_db_credentials_from_env,
    leer_inventario_multisheet,
    crear_mapeo_y_demanda_categorias,
    traducir_categorias_en_inventario,
    procesar_units_demand,
    cargar_inventario_warehouse_desde_db,
    cargar_inventario_center_desde_db,
    cargar_center_description_desde_db,
    cargar_demand_daily_desde_db,
    crear_mapeo_y_demanda_categorias_desde_db,
    cargar_inventario_warehouse_por_ids_desde_db,
    cargar_inventario_rdt_desde_db,
)

def load_data_from_db_rdt(db_credentials, ruta_queries, offeror_store_id, tipo):
  if not db_credentials:
      print("Configurando conexión a PostgreSQL...")
      try:
          db_credentials = get_db_credentials_from_env()
      except ValueError as e:
          print(f"Error: {e}")
          return
  
  print(f"\n=== CARGANDO DATOS DESDE BASE DE DATOS ===\n")
  
  # --- Carga de datos desde BD ---
  print("Cargando datos desde la base de datos...")
  
  # 1. Cargar Center Description
  print("1. Cargando Center Description...")
  df_center_description = cargar_center_description_desde_db(
      db_credentials,
      ruta_queries,
      center_id=None,
      offeror_store_id=offeror_store_id
  )
  if df_center_description.empty:
      print(f"Error: No se encontró información para los centro.")
      return
  
#   # 2. Cargar Demand Daily
#   print("2. Cargando Demand Daily...")
#   df_demand_daily = cargar_demand_daily_desde_db(db_credentials, ruta_queries, center_id, tipo=tipo)
#   if df_demand_daily.empty:
#       print("Advertencia: No se encontraron datos de demanda diaria.")
  
#   # 3. Procesar demanda y crear mapas
#   print("3. Procesando demanda y mapeo de categorías...")
#   demanda_porciones_data, id_a_categoria_map = crear_mapeo_y_demanda_categorias_desde_db(df_demand_daily)
#   if not demanda_porciones_data or not id_a_categoria_map:
#       print("Error crítico: No se pudieron procesar los datos de demanda.")
#       return
  
#   # 4. UnitsDemand: usar valores por defecto (1.0)
#   print("4. Configurando UnitsDemand (valores por defecto)...")
#   sku_a_porciones_equivalentes, sku_a_categoria_id_map = procesar_units_demand()
  
#   # 5. Cargar inventarios desde BD
#   print("5. Cargando inventarios desde BD...")
#   ct_inventario_general = cargar_inventario_center_desde_db(db_credentials, ruta_queries, center_id, sku_a_porciones_equivalentes, id_a_categoria_map, sku_a_categoria_id_map, tipo=tipo)
  
  # 6. Cargar inventario rdt completo desde BD
  print("6. Cargando inventario rdt completo desde BD...")
  inventario_rdt_completo = cargar_inventario_rdt_desde_db(db_credentials, ruta_queries)
  

  print("\n=== DATOS CARGADOS EXITOSAMENTE DESDE BD ===\n")

  return (
    df_center_description,
    inventario_rdt_completo,
)


def load_data_from_db(center_id, db_credentials, ruta_queries, offeror_store_id, is_simulation, warehouse_inventory_item_ids, tipo):
  if not center_id:
            center_id = input("Por favor, ingrese el ID del centro (UUID): ").strip()
  if not db_credentials:
      print("Configurando conexión a PostgreSQL...")
      try:
          db_credentials = get_db_credentials_from_env()
      except ValueError as e:
          print(f"Error: {e}")
          return
  
  print(f"\n=== CARGANDO DATOS DESDE BASE DE DATOS (Center ID: {center_id}) ===\n")
  
  # --- Carga de datos desde BD ---
  print("Cargando datos desde la base de datos...")
  
  # 1. Cargar Center Description
  print("1. Cargando Center Description...")
  df_center_description = cargar_center_description_desde_db(
      db_credentials,
      ruta_queries,
      center_id,
      offeror_store_id=offeror_store_id
  )
  if df_center_description.empty:
      print(f"Error: No se encontró información para el centro '{center_id}'.")
      return
  
  # 2. Cargar Demand Daily
  print("2. Cargando Demand Daily...")
  df_demand_daily = cargar_demand_daily_desde_db(db_credentials, ruta_queries, center_id, tipo=tipo)
  if df_demand_daily.empty:
      print("Advertencia: No se encontraron datos de demanda diaria.")
  
  # 3. Procesar demanda y crear mapas
  print("3. Procesando demanda y mapeo de categorías...")
  demanda_porciones_data, id_a_categoria_map = crear_mapeo_y_demanda_categorias_desde_db(df_demand_daily)
  if not demanda_porciones_data or not id_a_categoria_map:
      print("Error crítico: No se pudieron procesar los datos de demanda.")
      return
  
  # 4. UnitsDemand: usar valores por defecto (1.0)
  print("4. Configurando UnitsDemand (valores por defecto)...")
  sku_a_porciones_equivalentes, sku_a_categoria_id_map = procesar_units_demand()
  
  # 5. Cargar inventarios desde BD
  print("5. Cargando inventarios desde BD...")
  if is_simulation and warehouse_inventory_item_ids:
      wh_completo = cargar_inventario_warehouse_por_ids_desde_db(db_credentials, ruta_queries, warehouse_inventory_item_ids, sku_a_porciones_equivalentes, id_a_categoria_map, sku_a_categoria_id_map, tipo=tipo)
  else:
      wh_completo = cargar_inventario_warehouse_desde_db(db_credentials, ruta_queries, sku_a_porciones_equivalentes, id_a_categoria_map, sku_a_categoria_id_map, tipo=tipo)
  ct_inventario_general = cargar_inventario_center_desde_db(db_credentials, ruta_queries, center_id, sku_a_porciones_equivalentes, id_a_categoria_map, sku_a_categoria_id_map, tipo=tipo)
  
  # Pantry: mantener como lista vacía (no se usa en flujo normal)
  pantry_inventario_general = []
  
  print("\n=== DATOS CARGADOS EXITOSAMENTE DESDE BD ===\n")

  return (
    df_center_description,
    df_demand_daily,
    demanda_porciones_data,
    id_a_categoria_map,
    sku_a_porciones_equivalentes,
    sku_a_categoria_id_map,
    wh_completo,
    ct_inventario_general,
    pantry_inventario_general,
)


def load_data_from_excel(ruta_base_drive):
    # --- Comportamiento original: cargar desde Excel ---
    nombre_archivo_excel = "datos_integrados.xlsx"
    archivo = os.path.join(ruta_base_drive, nombre_archivo_excel)

    if not os.path.exists(archivo):
        print(f"Error CRÍTICO: No se encontró el archivo Excel en la ruta especificada: {archivo}")
        return 

    try:
        mod_time_timestamp = os.path.getmtime(archivo)
        utc_time = datetime.fromtimestamp(mod_time_timestamp, tz=timezone.utc)
        santiago_tz = ZoneInfo("America/Santiago")
        santiago_time = utc_time.astimezone(santiago_tz)
        mod_time_str = santiago_time.strftime('%d-%m-%Y %H:%M:%S %Z')
        print(f"\nPlanilla de datos '{nombre_archivo_excel}' actualizada por última vez el: {mod_time_str}")
    except Exception as e:
        print(f"Advertencia: No se pudo obtener la fecha de modificación del archivo. Error: {e}")

    try:
        df_center_description = pd.read_excel(archivo, sheet_name="CenterDescription", engine='openpyxl')
        if 'Canasta' not in df_center_description.columns: df_center_description['Canasta'] = 0
        if 'Despensa Social' not in df_center_description.columns: df_center_description['Despensa Social'] = 0
        if 'Distancia' not in df_center_description.columns: df_center_description['Distancia'] = pd.NA 
    except FileNotFoundError:
        print(f"Error: No se encontró el archivo Excel en '{archivo}'")
        return
    except Exception as e:
        print(f"Error al leer la hoja 'CenterDescription': {e}")
        return

    # --- Carga de datos comunes ANTES de la selección de flujo ---
    print("\nCargando datos comunes (Demanda, SKUs y Mapeo de Categorías)...")
    try:
        demanda_porciones_data, id_a_categoria_map = crear_mapeo_y_demanda_categorias(archivo)
        
        if not demanda_porciones_data or not id_a_categoria_map:
            print("Error crítico: No se pudieron cargar los datos de demanda o el mapa de categorías. Verifique la hoja 'DemandDaily'.")
            return
        
        sku_a_porciones_equivalentes, sku_a_categoria_id_map = procesar_units_demand(archivo)
    
    except Exception as e:
        print(f"Error inesperado durante la carga de datos comunes: {e}")
        return

    # Cargar todos los inventarios (Warehouse, Center, Pantry) y traducir sus categorías
    try:
        print("Cargando y traduciendo inventarios...")
        wh_completo_con_id = leer_inventario_multisheet(archivo, "Warehouse", "warehouse", sku_a_porciones_equivalentes)
        wh_completo = traducir_categorias_en_inventario(wh_completo_con_id, id_a_categoria_map, sku_a_categoria_id_map)
        
        ct_inventario_general_con_id = leer_inventario_multisheet(archivo, "Center", "center", sku_a_porciones_equivalentes)
        ct_inventario_general = traducir_categorias_en_inventario(ct_inventario_general_con_id, id_a_categoria_map, sku_a_categoria_id_map)
        
        pantry_inventario_con_id = leer_inventario_multisheet(archivo, "Pantry", "pantry", sku_a_porciones_equivalentes)
        pantry_inventario_general = traducir_categorias_en_inventario(pantry_inventario_con_id, id_a_categoria_map, sku_a_categoria_id_map)
    except Exception as e:
        print(f"Error durante la carga y traducción de inventarios: {e}")
        return
    
    return (
        df_center_description,
        None, 
        demanda_porciones_data,
        id_a_categoria_map,
        sku_a_porciones_equivalentes,
        sku_a_categoria_id_map,
        wh_completo,
        ct_inventario_general,
        pantry_inventario_general,
        archivo,
    )

    
    