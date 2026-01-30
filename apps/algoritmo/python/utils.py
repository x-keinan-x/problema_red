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
import json
import pandas as pd
from datetime import datetime, timedelta, date
import warnings
import shutil
import matplotlib.pyplot as plt
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from urllib.parse import quote_plus, urlparse

load_dotenv()

# Para Colab, si se necesita explícitamente:
# import pyodbc
# from google.colab import userdata
# from google.colab import files

# Desactivar la advertencia de Data Validation en openpyxl
warnings.filterwarnings("ignore", category=UserWarning, module='openpyxl')
# Suprimir SettingWithCopyWarning temporalmente si es muy persistente, aunque es mejor corregir la causa
pd.options.mode.chained_assignment = None # Descomentar con precaución

"""
Funciones Auxiliares -------------------------------------------------------------------------
"""
TOLERANCE = 0.0001 # Tolerancia global para comparaciones float

def get_db_credentials_from_env():
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        raise ValueError("DATABASE_URL no está configurada.")
    parsed = urlparse(database_url)
    if not parsed.hostname or not parsed.path or not parsed.username:
        raise ValueError("DATABASE_URL es inválida.")
    return {
        "dbname": parsed.path.lstrip("/"),
        "user": parsed.username,
        "password": parsed.password or "",
        "host": parsed.hostname,
        "port": str(parsed.port or 5432)
    }

def limpiar_directorio_graficos():
    """
    Verifica si el directorio de gráficos existe y lo elimina para asegurar una ejecución limpia.
    """
    directorio_graficos = "graficos_asignacion"
    if os.path.exists(directorio_graficos):
        try:
            shutil.rmtree(directorio_graficos)
            print(f"Directorio de gráficos anterior '{directorio_graficos}' ha sido eliminado.")
        except Exception as e:
            print(f"Error al eliminar el directorio de gráficos: {e}")

def get_day_names(fecha_retiro_dt, num_dias):
    """Obtiene los nombres de los días de la semana para el período."""
    days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
    if isinstance(fecha_retiro_dt, date) and not isinstance(fecha_retiro_dt, datetime):
        fecha_retiro_dt = datetime.combine(fecha_retiro_dt, datetime.min.time())
    return [days[(fecha_retiro_dt.weekday() + i) % 7] for i in range(num_dias)]

def obtener_datos_desde_db(query, db_credentials, db_type="postgresql", params=None):
    """
    Se conecta a la base de datos (PostgreSQL o SQL Server) usando SQLAlchemy, ejecuta una consulta
    y devuelve un DataFrame de Pandas.
    `db_credentials` es un diccionario con 'user', 'password', 'host', 'port', 'dbname'.
    `db_type` puede ser "postgresql" o "sqlserver".
    `params` es un diccionario con los parámetros para la query (ej: {'center_id': 'uuid'}).
    """
    try:
        # Codificar la contraseña para manejar caracteres especiales
        password_encoded = quote_plus(db_credentials['password'])

        if db_type.lower() == "postgresql":
            # Construir la URL de conexión para PostgreSQL
            connection_url = (
                f"postgresql://{db_credentials['user']}:{password_encoded}@"
                f"{db_credentials['host']}:{db_credentials['port']}/{db_credentials['dbname']}"
            )
        else:
            # Construir la URL de conexión para SQL Server (comportamiento original)
            connection_url = (
                f"mssql+pyodbc://{db_credentials['user']}:{password_encoded}@"
                f"{db_credentials['host']}:{db_credentials['port']}/{db_credentials['dbname']}?"
                "driver=ODBC+Driver+18+for+SQL+Server"
                "&Encrypt=yes&TrustServerCertificate=yes"
            )

        engine = create_engine(connection_url)

        with engine.begin() as connection:
            # print(f"Ejecutando consulta:\n{query[:200]}...")
            if params:
                query_text = text(query)
                result = connection.execute(query_text, params)
                df = pd.DataFrame(result.fetchall(), columns=result.keys())
            else:
                df = pd.read_sql_query(query, connection)
            print(df)
            print(f"Consulta exitosa. Se obtuvieron {len(df)} filas.")
            return df

    except Exception as e:
        print(f"Error al obtener datos desde la BD: {e}")
        return pd.DataFrame()

def leer_inventario_multisheet(fname, sheet, source, sku_equiv_portions_map):
    """
    Lee inventario, calcula fecha vencimiento, y determina porciones/unidad
    usando 'sku_equiv_portions_map' para SKUs con 'No es consumible' = 1.
    Añade lote_id único. Lanza ValueError si falta info crítica de fecha.
    La columna "Categoria" se lee como un ID y se traducirá posteriormente.
    """
    try:
        df = pd.read_excel(fname, sheet_name=sheet, engine='openpyxl')
    except ValueError:
        print(f"Advertencia: La hoja '{sheet}' no se encontró en el archivo '{fname}'. Se omitirá.")
        return []
    except ImportError:
         print("Error: Falta la librería 'openpyxl'. Ejecuta '!pip install openpyxl' en una celda de Colab.")
         raise

    inv = []
    if "Embalaje" not in df.columns: df["Embalaje"] = 1
    if "Divisible" not in df.columns: df["Divisible"] = 1
    if "Es unidad" not in df.columns: df["Es unidad"] = pd.NA
    if "Categoria" not in df.columns: df["Categoria"] = None 
    if "No es consumible" not in df.columns: df["No es consumible"] = 0
    if "Fecha de Ingreso" not in df.columns: df["Fecha de Ingreso"] = pd.NaT
    if "Norma" not in df.columns: df["Norma"] = 0
    if "SKU" not in df.columns:
        print(f"Error Crítico: Falta la columna 'SKU' en la hoja '{sheet}'.")
        return []
    if "Porciones" not in df.columns: df["Porciones"] = 0
    if "Guia" not in df.columns: df["Guia"] = None
    if sheet == "RDT" and "Correlativo" not in df.columns:
        print(f"Advertencia: Falta la columna 'Correlativo' en la hoja 'RDT'. Los productos no se podrán agrupar por caja RDT.")
        df["Correlativo"] = None
    if sheet == "Center" and "NombreCentroInventario" not in df.columns:
        pass

    for index, r in df.iterrows():
        fecha_venc_excel = pd.to_datetime(r.get("Fecha de vencimiento"), errors='coerce', dayfirst=False)
        fecha_ingreso_excel = pd.to_datetime(r.get("Fecha de Ingreso"), errors='coerce', dayfirst=False)
        norma_val = r.get("Norma")
        fecha_venc_dt = pd.NaT
        if pd.notna(fecha_venc_excel): fecha_venc_dt = fecha_venc_excel
        elif pd.notna(fecha_ingreso_excel):
            try:
                norma_dias = 0
                if pd.notna(norma_val): norma_dias = int(float(norma_val))
                fecha_venc_dt = fecha_ingreso_excel + timedelta(days=norma_dias)
            except (ValueError, TypeError): fecha_venc_dt = fecha_ingreso_excel
        else:
            error_msg = f"Error Crítico: SKU {r.get('SKU', 'N/A')} (Guía: {r.get('Guia', 'N/A')}) en hoja '{sheet}' (fila {index + 2}) no tiene fecha de vencimiento válida."
            raise ValueError(error_msg)
        if pd.isna(fecha_venc_dt): continue

        sku_val = r.get("SKU")
        if pd.isna(sku_val): continue
        try: sku_processed = int(float(sku_val))
        except (ValueError, TypeError): sku_processed = str(sku_val).strip()

        try: embalaje = int(float(r.get("Embalaje", 1))) if pd.notna(r.get("Embalaje")) else 1
        except: embalaje = 1
        if embalaje <= 0: embalaje = 1
        try: divisible = int(float(r.get("Divisible", 1))) if pd.notna(r.get("Divisible")) else 1
        except: divisible = 1
        if divisible <= 0: divisible = 1

        no_es_consumible_flag = 0
        no_es_consumible_val = r.get("No es consumible")
        if pd.notna(no_es_consumible_val):
            try:
                if math.isclose(float(no_es_consumible_val), 1.0): no_es_consumible_flag = 1
            except:
                if str(no_es_consumible_val).strip() == '1': no_es_consumible_flag = 1

        porciones_por_unidad = 0.0
        try:
            porciones_from_df = float(r.get("Porciones", 0))
            if porciones_from_df > 0:
                porciones_por_unidad = porciones_from_df
            elif no_es_consumible_flag == 1:
                equiv_portions = sku_equiv_portions_map.get(sku_processed)
                if equiv_portions is not None:
                    porciones_por_unidad = equiv_portions
                else:
                    porciones_por_unidad = 1.0
        except:
            if no_es_consumible_flag == 1:
                equiv_portions = sku_equiv_portions_map.get(sku_processed)
                if equiv_portions is not None:
                    porciones_por_unidad = equiv_portions
                else:
                    porciones_por_unidad = 1.0
            else:
                porciones_por_unidad = 0.0

        es_unidad_val = r.get("Es unidad")
        es_unidad_bool = False
        if pd.notna(es_unidad_val):
            try:
                 if math.isclose(float(es_unidad_val), 1.0): es_unidad_bool = True
            except:
                 if str(es_unidad_val).strip() == '1': es_unidad_bool = True
        if es_unidad_bool:
            porciones_por_unidad = 1.0

        if porciones_por_unidad < 0 or not math.isfinite(porciones_por_unidad): continue
        if porciones_por_unidad <= TOLERANCE and no_es_consumible_flag == 0: continue

        try: unidades = int(float(r.get("Unidades", 0)))
        except: unidades = 0
        if unidades < 0: unidades = 0
        porciones_disponibles_calc = unidades * porciones_por_unidad

        guia_val = r.get("Guia")
        lote_id = (
            str(guia_val) if pd.notna(guia_val) else f"NoGuia",
            sku_processed,
            fecha_venc_dt.strftime('%Y-%m-%d'),
            source
        )
        categoria_id_lote = r.get("Categoria")

        tipo_comida_inv = r.get("Tipo Comida")
        lote_data = {
            "lote_id": lote_id,
            "Guia": guia_val, "SKU": sku_processed, "Glosa SKU": r.get("Glosa SKU"),
            "Categoria": categoria_id_lote,
            "Tipo Comida": tipo_comida_inv,
            "porciones_por_unidad": porciones_por_unidad,
            "unidades_disponibles_orig": unidades,
            "porciones_disponibles": porciones_disponibles_calc,
            "fecha_venc_dt": fecha_venc_dt.to_pydatetime(),
            "Prioridad": r.get("Prioridad"), "Sellos": r.get("Sellos"),
            "Embalaje": embalaje, "Divisible": divisible,
            "Es unidad_orig": es_unidad_val,
            "No es consumible_flag": no_es_consumible_flag,
            "Fecha Ingreso_orig": fecha_ingreso_excel.strftime('%d-%m-%Y') if pd.notna(fecha_ingreso_excel) else None,
            "Norma_orig": norma_val,
            "source": source,
            "warehouse_inventory_item_id": r.get("warehouse_inventory_item_id")
        }
        if sheet == "RDT": 
            lote_data["Correlativo"] = r.get("Correlativo")
        if sheet == "Center" and "NombreCentroInventario" in df.columns:
            lote_data["NombreCentroInventario"] = r.get("NombreCentroInventario")

        inv.append(lote_data)
    return inv

def procesar_inventario_desde_df(df, source, sku_equiv_portions_map):
    """
    Toma un DataFrame (de Excel o BD) y lo procesa para que tenga la estructura de diccionario correcta.
    """
    inv = []
    # Asegurar que columnas opcionales existan en el DataFrame
    if "Embalaje" not in df.columns: df["Embalaje"] = 1
    if "Divisible" not in df.columns: df["Divisible"] = 1
    if "Es unidad" not in df.columns: df["Es unidad"] = pd.NA
    if "Categoria" not in df.columns: df["Categoria"] = None 
    if "No es consumible" not in df.columns: df["No es consumible"] = 0
    if "Fecha de Ingreso" not in df.columns: df["Fecha de Ingreso"] = pd.NaT
    if "Norma" not in df.columns: df["Norma"] = 0
    
    for index, r in df.iterrows():
        # Lógica de fecha de vencimiento (igual que en leer_inventario_multisheet)
        # Intentar parsear con formato DD/MM/YYYY primero (desde BD), luego formato estándar
        fecha_venc_str = r.get("Fecha de vencimiento")
        fecha_venc_excel = pd.NaT
        if pd.notna(fecha_venc_str):
            try:
                # Intentar formato DD/MM/YYYY (desde BD)
                fecha_venc_excel = pd.to_datetime(fecha_venc_str, format='%d/%m/%Y', errors='coerce')
                if pd.isna(fecha_venc_excel):
                    # Si falla, intentar formato estándar
                    fecha_venc_excel = pd.to_datetime(fecha_venc_str, errors='coerce', dayfirst=False)
            except:
                fecha_venc_excel = pd.to_datetime(fecha_venc_str, errors='coerce', dayfirst=False)
        
        fecha_ingreso_str = r.get("Fecha de Ingreso")
        fecha_ingreso_excel = pd.NaT
        if pd.notna(fecha_ingreso_str):
            try:
                # Intentar formato DD/MM/YYYY (desde BD)
                fecha_ingreso_excel = pd.to_datetime(fecha_ingreso_str, format='%d/%m/%Y', errors='coerce')
                if pd.isna(fecha_ingreso_excel):
                    # Si falla, intentar formato estándar
                    fecha_ingreso_excel = pd.to_datetime(fecha_ingreso_str, errors='coerce', dayfirst=False)
            except:
                fecha_ingreso_excel = pd.to_datetime(fecha_ingreso_str, errors='coerce', dayfirst=False)
        norma_val = r.get("Norma")
        fecha_venc_dt = pd.NaT
        if pd.notna(fecha_venc_excel): fecha_venc_dt = fecha_venc_excel
        elif pd.notna(fecha_ingreso_excel):
            try:
                norma_dias = 0
                if pd.notna(norma_val): norma_dias = int(float(norma_val))
                fecha_venc_dt = fecha_ingreso_excel + timedelta(days=norma_dias)
            except (ValueError, TypeError): fecha_venc_dt = fecha_ingreso_excel
        else:
            error_msg = f"Error Crítico: SKU {r.get('SKU', 'N/A')} (Guía: {r.get('Guia', 'N/A')}) en fuente '{source}' (fila {index}) no tiene fecha de vencimiento válida."
            print(error_msg) # No lanzar excepción para continuar, solo advertir
            continue
        if pd.isna(fecha_venc_dt): continue

        # Resto de la lógica de procesamiento (copiada de leer_inventario_multisheet)
        sku_val = r.get("SKU")
        if pd.isna(sku_val): continue
        try: sku_processed = int(float(sku_val))
        except (ValueError, TypeError): sku_processed = str(sku_val).strip()

        try: embalaje = int(float(r.get("Embalaje", 1))) if pd.notna(r.get("Embalaje")) else 1
        except: embalaje = 1
        if embalaje <= 0: embalaje = 1
        try: divisible = int(float(r.get("Divisible", 1))) if pd.notna(r.get("Divisible")) else 1
        except: divisible = 1
        if divisible <= 0: divisible = 1

        no_es_consumible_flag = 0
        no_es_consumible_val = r.get("No es consumible")
        if pd.notna(no_es_consumible_val):
            try:
                if math.isclose(float(no_es_consumible_val), 1.0): no_es_consumible_flag = 1
            except:
                if str(no_es_consumible_val).strip() == '1': no_es_consumible_flag = 1

        porciones_por_unidad = 0.0
        try:
            porciones_from_df = float(r.get("Porciones", 0))
            if porciones_from_df > 0:
                porciones_por_unidad = porciones_from_df
            elif no_es_consumible_flag == 1:
                equiv_portions = sku_equiv_portions_map.get(sku_processed)
                if equiv_portions is not None:
                    porciones_por_unidad = equiv_portions
                else:
                    porciones_por_unidad = 1.0
        except:
            if no_es_consumible_flag == 1:
                equiv_portions = sku_equiv_portions_map.get(sku_processed)
                if equiv_portions is not None:
                    porciones_por_unidad = equiv_portions
                else:
                    porciones_por_unidad = 1.0
            else:
                porciones_por_unidad = 0.0

        es_unidad_val = r.get("Es unidad")
        es_unidad_bool = False
        if pd.notna(es_unidad_val):
            try:
                 if math.isclose(float(es_unidad_val), 1.0): es_unidad_bool = True
            except:
                 if str(es_unidad_val).strip() == '1': es_unidad_bool = True
        if es_unidad_bool:
            porciones_por_unidad = 1.0

        if porciones_por_unidad < 0 or not math.isfinite(porciones_por_unidad): continue
        if porciones_por_unidad <= TOLERANCE and no_es_consumible_flag == 0: continue

        try: unidades = int(float(r.get("Unidades", 0)))
        except: unidades = 0
        if unidades < 0: unidades = 0
        porciones_disponibles_calc = unidades * porciones_por_unidad

        guia_val = r.get("Guia")
        lote_id = (
            str(guia_val) if pd.notna(guia_val) else f"NoGuia",
            sku_processed,
            fecha_venc_dt.strftime('%Y-%m-%d'),
            source
        )
        categoria_id_lote = r.get("Categoria")

        tipo_comida_inv = r.get("Tipo Comida")
        warehouse_item_id = r.get("warehouse_inventory_item_id")
        if pd.notna(warehouse_item_id):
            warehouse_item_id = str(warehouse_item_id)
        else:
            warehouse_item_id = None

        lote_data = {
            "lote_id": lote_id,
            "Guia": guia_val, "SKU": sku_processed, "Glosa SKU": r.get("Glosa SKU"),
            "Categoria": categoria_id_lote,
            "Tipo Comida": tipo_comida_inv,
            "porciones_por_unidad": porciones_por_unidad,
            "unidades_disponibles_orig": unidades,
            "porciones_disponibles": porciones_disponibles_calc,
            "fecha_venc_dt": fecha_venc_dt.to_pydatetime(),
            "Prioridad": r.get("Prioridad"), "Sellos": r.get("Sellos"),
            "Embalaje": embalaje, "Divisible": divisible,
            "Es unidad_orig": es_unidad_val,
            "No es consumible_flag": no_es_consumible_flag,
            "Fecha Ingreso_orig": fecha_ingreso_excel.strftime('%d-%m-%Y') if pd.notna(fecha_ingreso_excel) else None,
            "Norma_orig": norma_val,
            "source": source,
            "warehouse_inventory_item_id": warehouse_item_id
        }
        if source == "rdt_oferente" and "Correlativo" in r: 
            lote_data["Correlativo"] = r.get("Correlativo")
        if source == "center" and "NombreCentroInventario" in r:
            lote_data["NombreCentroInventario"] = r.get("NombreCentroInventario")

        inv.append(lote_data)
    return inv

def crear_mapeo_y_demanda_categorias(fname_or_df):
    """
    Lee la hoja 'DemandDaily' desde un archivo o un DataFrame para crear:
    1. Un diccionario de demanda por categoría (nombre).
    2. Un mapa de ID de categoría a nombre de categoría.
    Devuelve (demanda_data, id_a_cat_map).
    """
    try:
        if isinstance(fname_or_df, str):
            df = pd.read_excel(fname_or_df, sheet_name="DemandDaily", engine='openpyxl')
        else:
            df = fname_or_df # Ya es un DataFrame

        if "ID" not in df.columns or "Categoria" not in df.columns:
            print("Error Crítico: Faltan columnas 'ID' y/o 'Categoria' en la hoja/datos de 'DemandDaily'.")
            return {}, {}

        id_a_cat_map = {}
        for _, r in df.iterrows():
            cat_id = r.get("ID")
            cat_name = r.get("Categoria")
            if pd.notna(cat_id) and pd.notna(cat_name):
                try:
                    id_a_cat_map[int(float(cat_id))] = str(cat_name).strip().upper()
                except (ValueError, TypeError):
                    print(f"Advertencia: Se encontró un ID de categoría no numérico ('{cat_id}') en la hoja 'DemandDaily'. Se omitirá.")
                    continue

        dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
        demanda_data = {}
        if "Origen" not in df.columns: df["Origen"] = "Ambas"
        if "Equivalente" not in df.columns: df["Equivalente"] = None

        for _, r in df.iterrows():
            categoria_nombre = r.get("Categoria")
            categoria_id = r.get("ID")
            if pd.isna(categoria_nombre) or pd.isna(categoria_id): continue

            try:
                categoria_nombre_upper = str(categoria_nombre).strip().upper()
                int(float(categoria_id)) 
            except (ValueError, TypeError):
                continue
            
            equivalente_val = r.get("Equivalente")
            equivalente_nombre_final = None

            if pd.notna(equivalente_val):
                try:
                    equiv_id = int(float(equivalente_val))
                    equivalente_nombre_final = id_a_cat_map.get(equiv_id)
                except (ValueError, TypeError):
                    equivalente_nombre_final = str(equivalente_val).strip().upper()
            
            origen = r.get("Origen", "Ambas").strip().capitalize()
            if origen not in ["Centro", "Despensa", "Ambas"]: origen = "Ambas"
            
            try:
                if not all(d in r for d in dias): continue
                demanda_data[categoria_nombre_upper] = {
                    "pattern": [float(r.get(d, 0)) for d in dias],
                    "origen": origen,
                    "equivalente": equivalente_nombre_final
                }
            except (ValueError, TypeError): continue
        
        return demanda_data, id_a_cat_map
    except Exception as e:
        print(f"Error crítico al procesar los datos de DemandDaily: {e}")
        return {}, {}

def traducir_categorias_en_inventario(inventario, id_a_categoria_map, sku_a_categoria_id_map):
    """
    Traduce el ID de categoría a nombre de categoría.
    Si falta el ID en el inventario, intenta buscarlo por SKU en el mapa de UnitsDemand.
    Maneja tanto IDs numéricos como nombres de categoría directos (desde BD).
    Modifica la lista de inventario in-place.
    """
    categorias_validas = set(str(cat).strip().upper() for cat in id_a_categoria_map.values())
    
    for lote in inventario:
        categoria_id = lote.get("Categoria")
        
        if pd.isna(categoria_id):
            sku = lote.get("SKU")
            categoria_id_from_sku = sku_a_categoria_id_map.get(sku)
            if pd.notna(categoria_id_from_sku):
                nombre_categoria = id_a_categoria_map.get(int(categoria_id_from_sku), "No identificada")
                lote["Categoria"] = nombre_categoria
            else:
                lote["Categoria"] = "SIN CATEGORIA"
        else:
            categoria_str = str(categoria_id).strip().upper()
            
            try:
                categoria_id_num = int(float(categoria_id))
                nombre_categoria = id_a_categoria_map.get(categoria_id_num, "No identificada")
                lote["Categoria"] = nombre_categoria
            except (ValueError, TypeError):
                if categoria_str in categorias_validas:
                    lote["Categoria"] = categoria_str
                else:
                    sku = lote.get("SKU")
                    categoria_id_from_sku = sku_a_categoria_id_map.get(sku)
                    if pd.notna(categoria_id_from_sku):
                        nombre_categoria = id_a_categoria_map.get(int(categoria_id_from_sku), "No identificada")
                        lote["Categoria"] = nombre_categoria
                    else:
                        lote["Categoria"] = "No identificada (ID no numérico)"
    return inventario

def procesar_units_demand(fname_or_df=False):
    """
    Lee datos de la hoja/tabla UnitsDemand y crea dos mapas:
    1. SKU -> Porciones Equivalentes
    2. SKU -> ID de Categoría
    """
    try:
        if isinstance(fname_or_df, str):
             df = pd.read_excel(fname_or_df, sheet_name="UnitsDemand", engine='openpyxl')
        else:
            df = fname_or_df
            
        sku_equiv_portions = {}
        sku_a_categoria_id = {}

        required_cols = ["SKU", "Unidades", "Dias", "Beneficiarios", "Categoria"]
        if not all(col in df.columns for col in required_cols):
            print(f"Error Crítico: Faltan una o más columnas requeridas en 'UnitsDemand': {', '.join(required_cols)}")
            return {}, {}

        for _, r in df.iterrows():
            sku_val, unidades_ud, dias_ud, beneficiarios_ud, cat_id_ud = r.get("SKU"), r.get("Unidades"), r.get("Dias"), r.get("Beneficiarios"), r.get("Categoria")
            if pd.isna(sku_val) or pd.isna(unidades_ud) or pd.isna(dias_ud) or pd.isna(beneficiarios_ud):
                print(f"Advertencia: Fila incompleta en 'UnitsDemand' para SKU '{sku_val}'. Se omitirá.")
                continue
            try:
                try: sku_processed = int(float(sku_val))
                except: sku_processed = str(sku_val).strip()
                
                unidades_num, dias_num, beneficiarios_num = float(unidades_ud), float(dias_ud), float(beneficiarios_ud)
                if unidades_num <= 0:
                    print(f"Advertencia: 'Unidades' debe ser > 0 en 'UnitsDemand' para SKU {sku_processed}. Se omitirá.")
                    continue
                
                # Calcular porciones equivalentes
                sku_equiv_portions[sku_processed] = (dias_num * beneficiarios_num) / unidades_num
                
                # Mapear SKU a ID de Categoría
                if pd.notna(cat_id_ud):
                    sku_a_categoria_id[sku_processed] = int(float(cat_id_ud))

            except (ValueError, TypeError):
                print(f"Advertencia: Datos no numéricos en 'UnitsDemand' para SKU '{sku_val}'. Se omitirá.")
                continue
        return sku_equiv_portions, sku_a_categoria_id
    except FileNotFoundError:
        print(f"Advertencia: La hoja 'UnitsDemand' no se encontró en '{fname_or_df}'. No se calcularán porciones equivalentes.")
        return {}, {}
    except Exception as e:
        print(f"Error crítico al leer la hoja 'UnitsDemand': {e}")
        return {}, {}

def leer_roster(fname, centro_nombre):
    try:
        df = pd.read_excel(fname, sheet_name="Roster", engine='openpyxl')
        if "Centro" not in df.columns or "Familia" not in df.columns:
             print("Error Crítico: Faltan columnas 'Centro' o 'Familia' en la hoja 'Roster'.")
             return None
        df_centro = df[df['Centro'] == centro_nombre].copy()
        if df_centro.empty:
            print(f"Advertencia: No se encontraron beneficiarios para el centro '{centro_nombre}' en la hoja 'Roster'.")
            return {}
        df_centro['Familia_Proc'] = df_centro['Familia'].apply(lambda x: x if pd.notna(x) and x != '' else None)
        neg_id_counter = -1
        for idx in df_centro[df_centro['Familia_Proc'].isna()].index:
            df_centro.loc[idx, 'Familia_Proc'] = neg_id_counter
            neg_id_counter -= 1
        try:
            df_centro['Familia_Proc'] = pd.to_numeric(df_centro['Familia_Proc'], errors='coerce')
            non_numeric_families = df_centro['Familia_Proc'].isna()
            df_centro.loc[non_numeric_families, 'Familia_Proc'] = df_centro.loc[non_numeric_families].index.map(lambda i: f"FamiliaText_{i}")
            df_centro['Familia_Proc'] = df_centro['Familia_Proc'].apply(lambda x: int(x) if isinstance(x, float) and x.is_integer() else x)
        except Exception as e:
             print(f"Advertencia: Problema al procesar IDs de familia en Roster: {e}. Se usarán como strings.")
             df_centro['Familia_Proc'] = df_centro['Familia_Proc'].astype(str)
        return df_centro.groupby('Familia_Proc').size().to_dict()
    except FileNotFoundError:
        print(f"Advertencia: La hoja 'Roster' no se encontró en '{fname}'. No se puede procesar por familias.")
        return None
    except Exception as e:
        print(f"Error crítico al leer la hoja 'Roster': {e}")
        return None

def expandir_demanda_semanal(pattern, fecha_referencia, num_dias, benes=None):
    start = fecha_referencia.weekday()
    try:
        scaled = [float(x) for x in pattern]
        return [scaled[(start + i) % 7] for i in range(num_dias)]
    except (ValueError, TypeError):
        print("Error: El patrón de demanda no es numérico.")
        return [0.0] * num_dias

# === Funciones Auxiliares para Refactorización ===
def effective_expiration(lote, fecha_inicio_periodo, num_dias_periodo):
    exp_dt = lote.get("fecha_venc_dt")
    if not isinstance(exp_dt, datetime):
        if isinstance(exp_dt, pd.Timestamp): exp_dt = exp_dt.to_pydatetime()
        else: return datetime.min
    source = lote.get("source", "").lower()
    if source in ["center", "pantry", "centro_stock"]:
        period_end = fecha_inicio_periodo + timedelta(days=num_dias_periodo - 1)
        return min(exp_dt, period_end)
    return exp_dt

def _filtrar_inventario_inicial_por_fecha_efectiva(inv_cat, fecha_inicio_periodo, num_dias_periodo):
    inv_cat_initial = []
    if not isinstance(fecha_inicio_periodo, datetime) or not (isinstance(num_dias_periodo, int) and num_dias_periodo > 0): return inv_cat
    for lote in inv_cat:
        if "fecha_venc_dt" not in lote or "source" not in lote: continue
        if effective_expiration(lote, fecha_inicio_periodo, num_dias_periodo) >= fecha_inicio_periodo:
            inv_cat_initial.append(lote)
    return inv_cat_initial

def _filtrar_lotes_para_dia_consumo(lotes_disponibles_del_periodo, fecha_consumo_actual, prioridad_maxima, sellos_excluidos, dia_idx_actual, log_omisiones_lista, paso_actual_log="Filtro Día"):
    lotes_validos_para_dia = []
    for lote in lotes_disponibles_del_periodo:
        razon_omision = None
        if lote.get("Porciones", 0) <= TOLERANCE and not (lote.get("No es consumible_flag") == 1 and lote.get("unidades_disponibles_orig", 0) > 0):
            razon_omision = "Sin stock disponible"
        elif datetime.strptime(lote.get("Fecha de vencimiento"), "%d/%m/%Y") < fecha_consumo_actual:
            razon_omision = f"Vencido en fecha consumo ({fecha_consumo_actual.strftime('%d-%m-%Y')})"
        elif not (pd.isna(lote.get("Prioridad")) or lote.get("Prioridad") <= prioridad_maxima):
            prioridad_lote_str = lote.get('Prioridad')
            if isinstance(prioridad_lote_str, float) and prioridad_lote_str.is_integer():
                prioridad_lote_str = int(prioridad_lote_str)
            prioridad_maxima_display = prioridad_maxima
            if isinstance(prioridad_maxima, float) and prioridad_maxima.is_integer():
                prioridad_maxima_display = int(prioridad_maxima)
            elif isinstance(prioridad_maxima, int):
                 prioridad_maxima_display = prioridad_maxima
            razon_omision = f"Prioridad ({prioridad_lote_str}) > Máxima ({prioridad_maxima_display})"
        else:
            sello_lote = str(lote.get("Sellos", "")).strip().upper()
            sellos_excluidos_upper = [str(s).upper() for s in sellos_excluidos]
            if sello_lote and sello_lote in sellos_excluidos_upper:
                razon_omision = f"Sello excluido ('{sello_lote}')"
        if razon_omision:
            log_omisiones_lista.append({"Paso": paso_actual_log, "Dia": dia_idx_actual, "Fecha Consumo": fecha_consumo_actual.strftime("%d-%m-%Y"), "SKU": lote.get("SKU"), "Guia": lote.get("Guia"), "Source": lote.get("source"), "Fecha Vencimiento Original": lote.get("fecha_venc_dt", pd.NaT).strftime("%d-%m-%Y") if pd.notna(lote.get("fecha_venc_dt")) else "N/A", "Porciones Disponibles": lote.get("porciones_disponibles", 0), "Unidades Disponibles Orig": lote.get("unidades_disponibles_orig", 0), "Razon Omision": razon_omision})
        else:
            lotes_validos_para_dia.append(lote)
    return lotes_validos_para_dia

def _ordenar_lotes_para_asignacion(lotes_validos_dia, fecha_inicio_periodo, num_dias_periodo):
    if not lotes_validos_dia: return []
    return sorted(lotes_validos_dia, key=lambda lote: (
        effective_expiration(lote, fecha_inicio_periodo, num_dias_periodo),
        0 if lote.get("source", "").lower() in ["center", "pantry", "centro_stock"] else 1
    ))

def _determinar_tamano_bloque_asignacion(lote):
    divisible_lote = 1
    try:
        val = lote.get("Divisible")
        if pd.notna(val):
            num_val = int(float(val))
            if num_val > 0: divisible_lote = num_val
    except (ValueError, TypeError): pass
    embalaje_lote = 1
    try:
        val = lote.get("Embalaje")
        if pd.notna(val):
            num_val = int(float(val))
            if num_val > 0: embalaje_lote = num_val
    except (ValueError, TypeError): pass
    if divisible_lote > 1: assignment_block_size = divisible_lote
    else: assignment_block_size = embalaje_lote
    return max(1, assignment_block_size)

def _verificar_regla_50_porciento_y_disponibilidad_bloque(faltan_porciones_dia, lote, tamano_bloque, unidades_disponibles_lote, dia_idx_actual, fecha_consumo_actual, log_omisiones_lista, paso_actual_log="Regla 50%"):
    if tamano_bloque > unidades_disponibles_lote:
        log_omisiones_lista.append({"Paso": paso_actual_log, "Dia": dia_idx_actual, "Fecha Consumo": fecha_consumo_actual.strftime("%d-%m-%Y"), "SKU": lote.get("SKU"), "Guia": lote.get("Guia"), "Source": lote.get("source"), "Fecha Vencimiento Original": lote.get("fecha_venc_dt", pd.NaT).strftime("%d-%m-%Y") if pd.notna(lote.get("fecha_venc_dt")) else "N/A", "Razon Omision": f"Bloque mínimo ({tamano_bloque}) > Unidades disp. ({unidades_disponibles_lote})"})
        return False
    porciones_por_unidad_lote = lote.get("porciones_por_unidad", 0)
    no_es_consumible_flag_lote = lote.get("No es consumible_flag", 0)
    if no_es_consumible_flag_lote == 1 and porciones_por_unidad_lote <= TOLERANCE: return True
    portions_in_smallest_block = tamano_bloque * porciones_por_unidad_lote
    if portions_in_smallest_block <= TOLERANCE:
        log_omisiones_lista.append({"Paso": paso_actual_log, "Dia": dia_idx_actual, "Fecha Consumo": fecha_consumo_actual.strftime("%d-%m-%Y"), "SKU": lote.get("SKU"), "Guia": lote.get("Guia"), "Source": lote.get("source"), "Fecha Vencimiento Original": lote.get("fecha_venc_dt", pd.NaT).strftime("%d-%m-%Y") if pd.notna(lote.get("fecha_venc_dt")) else "N/A", "Razon Omision": "Bloque mínimo no aporta porciones"})
        return False
    ratio_cobertura = faltan_porciones_dia / portions_in_smallest_block
    if ratio_cobertura >= 0.5: return True
    else:
        log_omisiones_lista.append({"Paso": paso_actual_log, "Dia": dia_idx_actual, "Fecha Consumo": fecha_consumo_actual.strftime("%d-%m-%Y"), "SKU": lote.get("SKU"), "Guia": lote.get("Guia"), "Source": lote.get("source"), "Fecha Vencimiento Original": lote.get("fecha_venc_dt", pd.NaT).strftime("%d-%m-%Y") if pd.notna(lote.get("fecha_venc_dt")) else "N/A", "Razon Omision": f"No cumple regla 50% (Faltan: {faltan_porciones_dia:.1f}, Bloque aporta: {portions_in_smallest_block:.1f}, Ratio: {ratio_cobertura:.2f})"})
        return False

def _calcular_cantidades_finales_asignacion(faltan_porciones_dia, lote, tamano_bloque, unidades_disponibles_lote ):
    porciones_por_unidad_lote = lote.get("porciones_por_unidad", 0)
    porciones_stock_lote = lote.get("porciones_disponibles", 0)
    no_es_consumible_flag_lote = lote.get("No es consumible_flag", 0)
    units_to_assign = 0; portions_to_assign = 0.0
    if unidades_disponibles_lote < tamano_bloque: return 0, 0.0
    if porciones_por_unidad_lote > TOLERANCE:
        ideal_units_needed_float = faltan_porciones_dia / porciones_por_unidad_lote
        ideal_blocks_needed = ideal_units_needed_float / tamano_bloque
    else: ideal_blocks_needed = unidades_disponibles_lote / tamano_bloque if tamano_bloque > 0 else 0
    max_blocks_available = math.floor(unidades_disponibles_lote / tamano_bloque) if tamano_bloque > 0 else 0
    if max_blocks_available > 0:
        blocks_to_assign = math.floor(min(ideal_blocks_needed, max_blocks_available))
        if blocks_to_assign == 0 and max_blocks_available > 0:
            if (porciones_por_unidad_lote > TOLERANCE and ideal_units_needed_float > TOLERANCE) or \
               (porciones_por_unidad_lote <= TOLERANCE and no_es_consumible_flag_lote == 1 and faltan_porciones_dia > TOLERANCE):
                blocks_to_assign = 1
        units_to_assign = int(blocks_to_assign * tamano_bloque)
        units_to_assign = min(units_to_assign, unidades_disponibles_lote)
        if units_to_assign > 0:
            portions_to_assign = units_to_assign * porciones_por_unidad_lote
            portions_to_assign = min(portions_to_assign, porciones_stock_lote)
            if porciones_por_unidad_lote > TOLERANCE: portions_to_assign = min(portions_to_assign, faltan_porciones_dia)
            if portions_to_assign < TOLERANCE: portions_to_assign = 0.0
            if porciones_por_unidad_lote > TOLERANCE and portions_to_assign < (units_to_assign * porciones_por_unidad_lote) - TOLERANCE:
                units_needed_for_final_portions = math.floor(portions_to_assign / porciones_por_unidad_lote) if porciones_por_unidad_lote > TOLERANCE else 0
                final_blocks_for_portions = math.floor(units_needed_for_final_portions / tamano_bloque) if tamano_bloque > 0 else 0
                units_to_assign_calc = int(final_blocks_for_portions * tamano_bloque)
                if units_to_assign_calc < units_to_assign and units_to_assign_calc >=0 :
                    units_to_assign = units_to_assign_calc
                    portions_to_assign = units_to_assign * porciones_por_unidad_lote
                    portions_to_assign = min(portions_to_assign, porciones_stock_lote)
                    if porciones_por_unidad_lote > TOLERANCE: portions_to_assign = min(portions_to_assign, faltan_porciones_dia)
                    if portions_to_assign < TOLERANCE: portions_to_assign = 0.0
            if porciones_por_unidad_lote > TOLERANCE and portions_to_assign <= TOLERANCE: units_to_assign = 0
    else: units_to_assign = 0; portions_to_assign = 0.0
    return int(units_to_assign), portions_to_assign

def _crear_registro_asignacion(lote, dia_idx, fecha_consumo, unidades_asignadas, porciones_asignadas, fecha_inicio_periodo, num_dias_periodo):
    fecha_venc_efectiva = effective_expiration(lote, fecha_inicio_periodo, num_dias_periodo)
    return {"dia": dia_idx, "Fecha": fecha_consumo.strftime("%d-%m-%Y"), "Guia": lote.get("Guia"), "SKU": lote.get("SKU"), "Glosa SKU": lote.get("Glosa SKU"), "Categoria": lote.get("Categoria"), "porciones_asignadas": porciones_asignadas, "unidades_asignadas": unidades_asignadas, "fecha_venc": fecha_venc_efectiva.strftime("%d-%m-%Y"), "Fecha Vencimiento Original": lote.get("fecha_venc_dt").strftime("%d-%m-%Y"), "Prioridad": lote.get("Prioridad"), "Sellos": str(lote.get("Sellos")) if pd.notna(lote.get("Sellos")) else "", "Embalaje": lote.get("Embalaje"), "Divisible": lote.get("Divisible"), "Es unidad": lote.get("Es unidad_orig"), "source": lote.get("source"), "lote_id": lote.get("lote_id"), "warehouse_inventory_item_id": lote.get("warehouse_inventory_item_id")}

def _actualizar_inventario_lote_trabajo(lote_trabajo, porciones_asignadas, unidades_asignadas):
    lote_trabajo["porciones_disponibles"] -= porciones_asignadas
    ppu = lote_trabajo.get("porciones_por_unidad", 0)
    if ppu > TOLERANCE:
        lote_trabajo["unidades_disponibles_orig"] = math.floor(lote_trabajo["porciones_disponibles"] / ppu)
    else:
        lote_trabajo["unidades_disponibles_orig"] -= unidades_asignadas
    lote_trabajo["porciones_disponibles"] = max(0, lote_trabajo["porciones_disponibles"])
    lote_trabajo["unidades_disponibles_orig"] = max(0, lote_trabajo.get("unidades_disponibles_orig",0))

# --- Funciones de Asignación ---
def asignar_dia_a_dia(inv_cat, demand, fecha_inicio_periodo, num_dias_periodo, prioridad_maxima, sellos_excluidos, cat):
    asigns, falt = [], []
    omitted_log_main = []
    inv_cat_para_periodo = _filtrar_inventario_inicial_por_fecha_efectiva(inv_cat, fecha_inicio_periodo, num_dias_periodo)
    if not inv_cat_para_periodo:
        df_asignado = pd.DataFrame(columns=["dia", "Fecha", "SKU", "unidades_asignadas", "porciones_asignadas", "fecha_venc", "source", "lote_id"])
        df_faltante = pd.DataFrame({'dia': range(num_dias_periodo), 'Fecha': [(fecha_inicio_periodo + timedelta(days=i)).strftime('%d-%m-%Y') for i in range(num_dias_periodo)], 'porciones_faltantes': demand[:num_dias_periodo]})
        return df_asignado, df_faltante, inv_cat_para_periodo, omitted_log_main
    inv_cat_work = [l.copy() for l in inv_cat_para_periodo]
    for dia_idx in range(num_dias_periodo):
        if dia_idx >= len(demand): break
        faltan_porciones_este_dia = float(demand[dia_idx])
        if faltan_porciones_este_dia <= TOLERANCE: continue
        fecha_consumo_actual = fecha_inicio_periodo + timedelta(days=dia_idx)
        lotes_validos_para_hoy = _filtrar_lotes_para_dia_consumo(inv_cat_work, fecha_consumo_actual, prioridad_maxima, sellos_excluidos, dia_idx, omitted_log_main, paso_actual_log=f"Asignación Diaria Cat {cat} (Filtro Día)")
        lotes_ordenados_hoy = _ordenar_lotes_para_asignacion(lotes_validos_para_hoy, fecha_inicio_periodo, num_dias_periodo)
        for lote_seleccionado_ordenado in lotes_ordenados_hoy:
            if faltan_porciones_este_dia <= TOLERANCE: break
            lote_de_trabajo = next((l for l in inv_cat_work if l.get("lote_id") == lote_seleccionado_ordenado.get("lote_id")), None)
            if not lote_de_trabajo: continue
            tamano_bloque = _determinar_tamano_bloque_asignacion(lote_de_trabajo)
            ppu_lote_trabajo = lote_de_trabajo["porciones_por_unidad"]
            if ppu_lote_trabajo <= TOLERANCE: unidades_disponibles_lote_actual = lote_de_trabajo.get("unidades_disponibles_orig", 0)
            else: unidades_disponibles_lote_actual = math.floor(lote_de_trabajo["porciones_disponibles"] / ppu_lote_trabajo)
            if unidades_disponibles_lote_actual <= 0: continue
            proceder_con_asignacion = _verificar_regla_50_porciento_y_disponibilidad_bloque(faltan_porciones_este_dia, lote_de_trabajo, tamano_bloque, unidades_disponibles_lote_actual, dia_idx, fecha_consumo_actual, omitted_log_main, paso_actual_log=f"Asignación Diaria Cat {cat} (Regla 50%)")
            if proceder_con_asignacion:
                unidades_a_asignar, porciones_a_asignar = _calcular_cantidades_finales_asignacion(faltan_porciones_este_dia, lote_de_trabajo, tamano_bloque, unidades_disponibles_lote_actual)
                if unidades_a_asignar > 0:
                    registro = _crear_registro_asignacion(lote_de_trabajo, dia_idx, fecha_consumo_actual, unidades_a_asignar, porciones_a_asignar, fecha_inicio_periodo, num_dias_periodo)
                    asigns.append(registro)
                    _actualizar_inventario_lote_trabajo(lote_de_trabajo, porciones_a_asignar, unidades_a_asignar)
                    faltan_porciones_este_dia -= porciones_a_asignar
        if faltan_porciones_este_dia > TOLERANCE:
            falt.append({"dia": dia_idx, "porciones_faltantes": faltan_porciones_este_dia, "Fecha": fecha_consumo_actual.strftime("%d-%m-%Y")})
    df_asignado_final = pd.DataFrame(asigns); df_faltante_final = pd.DataFrame(falt)
    cols_asignado_esperadas = ["dia", "Fecha", "Guia", "SKU", "Glosa SKU", "Categoria", "porciones_asignadas", "unidades_asignadas", "fecha_venc", "Fecha Vencimiento Original", "Prioridad", "Sellos", "Embalaje", "Divisible", "Es unidad", "source", "lote_id"]
    for col in cols_asignado_esperadas:
        if col not in df_asignado_final.columns: df_asignado_final[col] = None
    if not df_asignado_final.empty:
        if 'unidades_asignadas' in df_asignado_final.columns: df_asignado_final['unidades_asignadas'] = pd.to_numeric(df_asignado_final['unidades_asignadas'], errors='coerce').fillna(0).astype(int)
        if 'porciones_asignadas' in df_asignado_final.columns: df_asignado_final['porciones_asignadas'] = pd.to_numeric(df_asignado_final['porciones_asignadas'], errors='coerce').fillna(0).astype(float)
        if 'Prioridad' in df_asignado_final.columns: df_asignado_final['Prioridad'] = pd.to_numeric(df_asignado_final['Prioridad'], errors='coerce')
        if 'Embalaje' in df_asignado_final.columns: df_asignado_final['Embalaje'] = pd.to_numeric(df_asignado_final['Embalaje'], errors='coerce').fillna(1).astype(int)
        if 'Divisible' in df_asignado_final.columns: df_asignado_final['Divisible'] = pd.to_numeric(df_asignado_final['Divisible'], errors='coerce').fillna(1).astype(int)
        if 'Categoria' in df_asignado_final.columns: df_asignado_final['Categoria'] = df_asignado_final['Categoria'].astype(str)
        if 'Es unidad' in df_asignado_final.columns: df_asignado_final['Es unidad'] = df_asignado_final['Es unidad'].apply(lambda x: '' if pd.isna(x) else str(int(x)) if isinstance(x, int) or (isinstance(x, float) and x.is_integer()) else str(x))
    cols_faltante_esperadas = ["dia", "porciones_faltantes", "Fecha"]
    for col in cols_faltante_esperadas:
        if col not in df_faltante_final.columns: df_faltante_final[col] = None
    if not df_faltante_final.empty and 'porciones_faltantes' in df_faltante_final.columns:
         df_faltante_final['porciones_faltantes'] = pd.to_numeric(df_faltante_final['porciones_faltantes'], errors='coerce').fillna(0).astype(float)
    return df_asignado_final, df_faltante_final, inv_cat_work, omitted_log_main

def post_procesar_faltantes_total(df_faltante_inicial, inv_cat_work, fecha_retiro_dt, num_dias_cobertura, dem_cat_original, prioridad_maxima, sellos_excluidos):
    post_asigns = []
    omitted_log_post = []
    total_faltante = df_faltante_inicial['porciones_faltantes'].sum() if not df_faltante_inicial.empty else 0.0
    if total_faltante <= TOLERANCE: return pd.DataFrame(post_asigns), 0.0, omitted_log_post

    lotes_validos_para_post = _filtrar_lotes_para_dia_consumo(inv_cat_work, fecha_retiro_dt, prioridad_maxima,sellos_excluidos, -1, omitted_log_post, paso_actual_log="Post-Proceso (Filtro Inicial)")
    lotes_ordenados_post = _ordenar_lotes_para_asignacion(lotes_validos_para_post, fecha_retiro_dt, num_dias_cobertura)

    for l_post_ordenado in lotes_ordenados_post:
        if total_faltante <= TOLERANCE: break
        lote_de_trabajo_post = next((l for l in inv_cat_work if l.get("lote_id") == l_post_ordenado.get("lote_id")), None)
        if not lote_de_trabajo_post: continue
        porciones_por_unidad_lote = lote_de_trabajo_post.get("porciones_por_unidad", 0)
        if porciones_por_unidad_lote <= TOLERANCE: available_units = lote_de_trabajo_post.get("unidades_disponibles_orig", 0)
        else: available_units = math.floor(lote_de_trabajo_post.get("porciones_disponibles", 0) / porciones_por_unidad_lote)
        if available_units <= 0: continue
        tamano_bloque = _determinar_tamano_bloque_asignacion(lote_de_trabajo_post)

        porciones_nominales_del_bloque = tamano_bloque * porciones_por_unidad_lote
        porciones_utilizables_del_bloque_calculadas = 0.0
        if porciones_por_unidad_lote > TOLERANCE and porciones_nominales_del_bloque > TOLERANCE:
            porciones_del_bloque_restantes_sim = porciones_nominales_del_bloque
            for d_sim in range(num_dias_cobertura):
                if d_sim >= len(dem_cat_original): break
                fecha_dia_sim = fecha_retiro_dt + timedelta(days=d_sim)
                if lote_de_trabajo_post["fecha_venc_dt"] >= fecha_dia_sim and porciones_del_bloque_restantes_sim > TOLERANCE:
                    demanda_original_del_dia = dem_cat_original[d_sim]
                    consumo_del_dia_del_bloque = min(demanda_original_del_dia, porciones_del_bloque_restantes_sim)
                    porciones_utilizables_del_bloque_calculadas += consumo_del_dia_del_bloque
                    porciones_del_bloque_restantes_sim -= consumo_del_dia_del_bloque
                else: break

        proceder_con_asignacion_post = False
        if porciones_por_unidad_lote <= TOLERANCE: proceder_con_asignacion_post = True
        elif porciones_nominales_del_bloque > TOLERANCE:
            ratio_utilizacion = porciones_utilizables_del_bloque_calculadas / porciones_nominales_del_bloque
            if ratio_utilizacion >= 0.5: proceder_con_asignacion_post = True
            else: omitted_log_post.append({"Paso": "Post-Proceso (Regla 50%)", "SKU": lote_de_trabajo_post.get("SKU"), "Razon Omision": f"No cumple regla 50% util. (Util: {porciones_utilizables_del_bloque_calculadas:.1f}, Nom: {porciones_nominales_del_bloque:.1f}, Ratio: {ratio_utilizacion:.2f})"})
        else: omitted_log_post.append({"Paso": "Post-Proceso (Regla 50%)", "SKU": lote_de_trabajo_post.get("SKU"), "Razon Omision": "Bloque nominal no aporta porciones (post)"})

        if not proceder_con_asignacion_post: continue
        unidades_a_asignar, porciones_a_asignar = _calcular_cantidades_finales_asignacion(total_faltante, lote_de_trabajo_post, tamano_bloque, available_units)
        if unidades_a_asignar > 0:
            registro_post = _crear_registro_asignacion(lote_de_trabajo_post, -1, datetime.strptime("01-01-1900", "%d-%m-%Y"), unidades_a_asignar, porciones_a_asignar, fecha_retiro_dt, num_dias_cobertura)
            registro_post["Fecha"] = "Post-Proceso Total"; del registro_post["dia"]; del registro_post["fecha_venc"]
            post_asigns.append(registro_post)
            _actualizar_inventario_lote_trabajo(lote_de_trabajo_post, porciones_a_asignar, unidades_a_asignar)
            total_faltante -= porciones_a_asignar
    df_post_asignado = pd.DataFrame(post_asigns)
    cols_post_asignado_esperadas = ["Fecha", "Guia", "SKU", "Glosa SKU", "Categoria", "porciones_asignadas", "unidades_asignadas", "Fecha Vencimiento Original", "Prioridad", "Sellos", "Embalaje", "Divisible", "Es unidad", "source", "lote_id"]
    for col in cols_post_asignado_esperadas:
        if col not in df_post_asignado.columns: df_post_asignado[col] = None
    if not df_post_asignado.empty:
        if 'unidades_asignadas' in df_post_asignado.columns: df_post_asignado['unidades_asignadas'] = pd.to_numeric(df_post_asignado['unidades_asignadas'], errors='coerce').fillna(0).astype(int)
        if 'porciones_asignadas' in df_post_asignado.columns: df_post_asignado['porciones_asignadas'] = pd.to_numeric(df_post_asignado['porciones_asignadas'], errors='coerce').fillna(0).astype(float)
        if 'Prioridad' in df_post_asignado.columns: df_post_asignado['Prioridad'] = pd.to_numeric(df_post_asignado['Prioridad'], errors='coerce')
        if 'Embalaje' in df_post_asignado.columns: df_post_asignado['Embalaje'] = pd.to_numeric(df_post_asignado['Embalaje'], errors='coerce').fillna(1).astype(int)
        if 'Divisible' in df_post_asignado.columns: df_post_asignado['Divisible'] = pd.to_numeric(df_post_asignado['Divisible'], errors='coerce').fillna(1).astype(int)
        if 'Categoria' in df_post_asignado.columns: df_post_asignado['Categoria'] = df_post_asignado['Categoria'].astype(str)
        if 'Es unidad' in df_post_asignado.columns: df_post_asignado['Es unidad'] = df_post_asignado['Es unidad'].apply(lambda x: '' if pd.isna(x) else str(int(x)) if isinstance(x, int) or (isinstance(x, float) and x.is_integer()) else str(x))
    return df_post_asignado, total_faltante, omitted_log_post

def leer_query_desde_archivo(ruta_archivo):
    """
    Lee una consulta SQL desde un archivo de texto.
    Devuelve la consulta como un string, o None si hay un error.
    """
    try:
        with open(ruta_archivo, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        print(f"Error: No se encontró el archivo de consulta en la ruta: {ruta_archivo}")
        return None
    except Exception as e:
        print(f"Error al leer el archivo de consulta {ruta_archivo}: {e}")
        return None

def cargar_inventario_warehouse_desde_db(db_credentials, ruta_queries, sku_equiv_portions_map, id_a_categoria_map, sku_a_categoria_id_map, tipo=None):
    """
    Carga inventario de warehouse desde la base de datos usando query SQL.
    
    Args:
        tipo: "FOOD" para alimentos, "NON_FOOD" para no alimentos, None para ambos
    """
    try:
        query_path = os.path.join(ruta_queries, 'query_warehouse_inventory.sql')
        sql_query = leer_query_desde_archivo(query_path)
        if sql_query is None:
            print("Error: No se pudo leer la query de warehouse.")
            return []
        
        df_warehouse = obtener_datos_desde_db(sql_query, db_credentials, "postgresql")
        if df_warehouse.empty:
            print("Advertencia: La consulta de Warehouse no devolvió datos.")
            return []
        
        if tipo:
            if tipo == "FOOD":
                df_warehouse = df_warehouse[df_warehouse["No es consumible"] == 0]
            elif tipo == "NON_FOOD":
                df_warehouse = df_warehouse[df_warehouse["No es consumible"] == 1]
        
        inventario_procesado = procesar_inventario_desde_df(df_warehouse, "warehouse", sku_equiv_portions_map)
        inventario_traducido = traducir_categorias_en_inventario(inventario_procesado, id_a_categoria_map, sku_a_categoria_id_map)
        return inventario_traducido
    except Exception as e:
        print(f"Error al cargar inventario warehouse desde BD: {e}")
        return []

def cargar_inventario_center_desde_db(db_credentials, ruta_queries, center_id, sku_equiv_portions_map, id_a_categoria_map, sku_a_categoria_id_map, tipo=None):
    """
    Carga inventario de center desde la base de datos usando query SQL.
    
    Args:
        tipo: "FOOD" para alimentos, "NON_FOOD" para no alimentos, None para ambos
    """
    try:
        query_path = os.path.join(ruta_queries, 'query_center_inventory.sql')
        sql_query = leer_query_desde_archivo(query_path)
        if sql_query is None:
            print("Error: No se pudo leer la query de center inventory.")
            return []
        
        params = {'center_id': center_id}
        df_center = obtener_datos_desde_db(sql_query, db_credentials, "postgresql", params=params)
        if df_center.empty:
            print("Advertencia: La consulta de Center Inventory no devolvió datos.")
            return []
        
        if tipo:
            if tipo == "FOOD":
                df_center = df_center[df_center["No es consumible"] == 0]
            elif tipo == "NON_FOOD":
                df_center = df_center[df_center["No es consumible"] == 1]
        
        inventario_procesado = procesar_inventario_desde_df(df_center, "center", sku_equiv_portions_map)
        inventario_traducido = traducir_categorias_en_inventario(inventario_procesado, id_a_categoria_map, sku_a_categoria_id_map)
        return inventario_traducido
    except Exception as e:
        print(f"Error al cargar inventario center desde BD: {e}")
        return []

def cargar_center_description_desde_db(db_credentials, ruta_queries, center_id, offeror_store_id=None):
    """
    Carga información de center description desde la base de datos usando query SQL.
    Retorna un DataFrame con las columnas: Nombre, Beneficiarios, Prioridad, Sellos, Canasta, Despensa Social, Distancia
    """
    try:
        query_path = os.path.join(ruta_queries, 'query_center_configuration.sql')
        sql_query = leer_query_desde_archivo(query_path)
        if sql_query is None:
            print("Error: No se pudo leer la query de center configuration.")
            return pd.DataFrame()
        
        params = {
            'center_id': center_id,
            'offeror_store_id': offeror_store_id
        }
        df_center_desc = obtener_datos_desde_db(sql_query, db_credentials, "postgresql", params=params)
        if df_center_desc.empty:
            print("Advertencia: La consulta de Center Configuration no devolvió datos.")
            return pd.DataFrame()
        
        # Asegurar que las columnas esperadas existan
        if 'Canasta' not in df_center_desc.columns: df_center_desc['Canasta'] = 0
        if 'Despensa Social' not in df_center_desc.columns: df_center_desc['Despensa Social'] = 0
        if 'Distancia' not in df_center_desc.columns: df_center_desc['Distancia'] = pd.NA
        
        return df_center_desc
    except Exception as e:
        print(f"Error al cargar center description desde BD: {e}")
        return pd.DataFrame()

def cargar_demand_daily_desde_db(db_credentials, ruta_queries, center_id, tipo=None):
    """
    Carga demanda diaria desde la base de datos usando query SQL.
    Retorna un DataFrame con las columnas: categoria, tipo_comida, Lunes, Martes, ..., Domingo, Origen, Equivalente
    
    Args:
        tipo: "FOOD" para alimentos, "NON_FOOD" para no alimentos, None para ambos
    """
    try:
        query_path = os.path.join(ruta_queries, 'query_demand_daily.sql')
        sql_query = leer_query_desde_archivo(query_path)
        if sql_query is None:
            print("Error: No se pudo leer la query de demand daily.")
            return pd.DataFrame()
        
        params = {'center_id': center_id}
        df_demand = obtener_datos_desde_db(sql_query, db_credentials, "postgresql", params=params)
        if df_demand.empty:
            print("Advertencia: La consulta de Demand Daily no devolvió datos.")
            return pd.DataFrame()
        
        if tipo:
            if tipo == "FOOD":
                df_demand = df_demand[df_demand["tipo_comida"].notna()]
            elif tipo == "NON_FOOD":
                df_demand = df_demand[df_demand["tipo_comida"].isna()]
        
        return df_demand
    except Exception as e:
        print(f"Error al cargar demand daily desde BD: {e}")
        return pd.DataFrame()
    
def cargar_inventario_rdt_desde_db(db_credentials, ruta_queries):
    try:
        query_path = os.path.join(ruta_queries, 'query_donation_box_inventory.sql')
        sql_query = leer_query_desde_archivo(query_path)
        if sql_query is None:
            print("Error: No se pudo leer la query de donation box inventory.")
            return pd.DataFrame()

        df_donation_box_inventory = obtener_datos_desde_db(sql_query, db_credentials, "postgresql")
        if df_donation_box_inventory.empty:
            print("Advertencia: La consulta de Donation Box Inventory no devolvió datos.")
            return pd.DataFrame() 
        
        return df_donation_box_inventory
    except Exception as e:
        print(f"Error al cargar donation box inventory desde BD: {e}")
        return pd.DataFrame()

def registrar_propuesta_warehouse_en_bd(df_propuesta, center_id, db_credentials, ruta_queries, channel='SAN_BERNARDO_WAREHOUSE', observations=None, dias_cobertura=None, center_supply_request_id=None):
    """
    Registra la propuesta de warehouse creando offer, center_offer y offer_items, y actualiza el inventario.
    
    Args:
        center_id: UUID del centro a procesar
        center_supply_request_id: UUID de la solicitud de suministro (center_supply_request) - opcional, si se pasa se usa para asociar la center_offer
    """
    print("\n--- REGISTRANDO PROPUESTA EN BASE DE DATOS ---")
    if df_propuesta is None or df_propuesta.empty:
        print("No hay propuesta de warehouse para registrar.")
        return None
    if not center_id:
        print("No se puede registrar la propuesta sin center_id.")
        return None
    if 'warehouse_inventory_item_id' not in df_propuesta.columns:
        print("La propuesta no incluye warehouse_inventory_item_id; no se registrará en BD.")
        return None

    df_items = df_propuesta[['warehouse_inventory_item_id', 'unidades_asignadas']].copy()
    df_items = df_items.dropna(subset=['warehouse_inventory_item_id'])
    if df_items.empty:
        print("No hay items con warehouse_inventory_item_id para registrar.")
        return None

    df_items['unidades_asignadas'] = pd.to_numeric(df_items['unidades_asignadas'], errors='coerce').fillna(0).astype(int)
    df_items = df_items[df_items['unidades_asignadas'] > 0]
    if df_items.empty:
        print("Las unidades asignadas son cero; no se registrará oferta.")
        return None

    df_items_agrupados = df_items.groupby('warehouse_inventory_item_id', as_index=False)['unidades_asignadas'].sum()
    items_payload = []
    for _, row in df_items_agrupados.iterrows():
        warehouse_item_id = str(row['warehouse_inventory_item_id']).strip()
        if not warehouse_item_id:
            continue
        quantity = int(row['unidades_asignadas'])
        if quantity <= 0:
            continue
        items_payload.append({
            "warehouse_inventory_item_id": warehouse_item_id,
            "quantity": quantity
        })

    if not items_payload:
        print("No se construyó payload para registrar oferta.")
        return None

    query_path = os.path.join(ruta_queries, 'query_register_offer_assignment.sql')
    sql_query = leer_query_desde_archivo(query_path)
    if sql_query is None:
        print("No se encontró la query para registrar oferta.")
        return None

    days_covered_value = int(dias_cobertura) if dias_cobertura is not None else 0
    
    params = {
        'center_id': center_id,
        'channel': channel,
        'observations': observations or '',
        'offer_items': json.dumps(items_payload),
        'days_covered': days_covered_value,
    }
    
    if center_supply_request_id:
        params['center_supply_request_id'] = center_supply_request_id

    resultado = obtener_datos_desde_db(sql_query, db_credentials, "postgresql", params=params)
    if resultado.empty:
        print("La query de registro de oferta no retornó datos.")
        return None

    offer_id = resultado.iloc[0].get('offer_id')
    print(f"Oferta registrada exitosamente con ID: {offer_id}")
    return offer_id

def crear_mapeo_y_demanda_categorias_desde_db(df_demand_daily):
    """
    Crea el mapeo de categorías y demanda desde un DataFrame de demand_daily (desde BD).
    Estructura la demanda por tupla (categoría + tipo_comida) con assignment_order.
    Para productos no consumibles (sin tipo_comida), agrupa solo por categoría.
    """
    try:
        if df_demand_daily.empty:
            print("Error: El DataFrame de demanda está vacío.")
            return {}, {}
        
        id_a_cat_map = {}
        categorias_unicas = df_demand_daily['categoria'].dropna().unique()
        for idx, cat_name in enumerate(categorias_unicas, start=1):
            id_a_cat_map[idx] = str(cat_name).strip().upper()
        
        dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"]
        demanda_data = {}
        
        for _, r in df_demand_daily.iterrows():
            categoria_nombre = r.get('categoria')
            tipo_comida = r.get('tipo_comida')
            assignment_order = r.get('Assignment Order')
            
            if pd.isna(categoria_nombre):
                continue
            
            categoria_nombre_upper = str(categoria_nombre).strip().upper()
            
            if pd.notna(tipo_comida) and str(tipo_comida).strip() != "":
                tipo_comida_str = str(tipo_comida).strip().upper()
                tupla_key = f"{categoria_nombre_upper}_{tipo_comida_str}"
                assignment_order_val = int(float(assignment_order)) if pd.notna(assignment_order) else 9999
            else:
                tupla_key = categoria_nombre_upper
                tipo_comida_str = None
                assignment_order_val = 9999
            
            if tupla_key not in demanda_data:
                pattern = [0.0] * 7
                for idx_dia, dia in enumerate(dias):
                    valor_dia = r.get(dia, 0)
                    try:
                        pattern[idx_dia] = float(valor_dia)
                    except (ValueError, TypeError):
                        pass
                
                origen = r.get("Origen", "Centro")
                if origen not in ["Centro", "Despensa", "Ambas"]:
                    origen = "Centro"
                
                equivalente = r.get("Equivalente")
                equivalente_final = None
                if pd.notna(equivalente):
                    try:
                        equiv_id = int(float(equivalente))
                        equivalente_final = id_a_cat_map.get(equiv_id)
                    except (ValueError, TypeError):
                        equivalente_final = str(equivalente).strip().upper()
                
                demanda_data[tupla_key] = {
                    "categoria": categoria_nombre_upper,
                    "tipo_comida": tipo_comida_str,
                    "assignment_order": assignment_order_val,
                    "pattern": pattern,
                    "origen": origen,
                    "equivalente": equivalente_final
                }
            else:
                for idx_dia, dia in enumerate(dias):
                    valor_dia = r.get(dia, 0)
                    try:
                        demanda_data[tupla_key]["pattern"][idx_dia] += float(valor_dia)
                    except (ValueError, TypeError):
                        pass
        
        return demanda_data, id_a_cat_map
    except Exception as e:
        print(f"Error crítico al procesar los datos de DemandDaily desde BD: {e}")
        return {}, {}

def guardar_grafico(fig, nombre_base):
    """
    Guarda la figura de Matplotlib en un archivo PNG dentro de una carpeta 'graficos_asignacion'.
    Cierra la figura para liberar memoria y permitir que el script continúe.
    """
    try:
        directorio_graficos = "graficos_asignacion"
        if not os.path.exists(directorio_graficos):
            os.makedirs(directorio_graficos)
            print(f"Directorio '{directorio_graficos}' creado para guardar los gráficos.")

        # Limpiar el nombre base para que sea un nombre de archivo válido
        nombre_base_limpio = "".join(c for c in nombre_base if c.isalnum() or c in (' ', '_')).rstrip()
        nombre_base_limpio = nombre_base_limpio.replace(' ', '_')
        
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
        nombre_archivo = os.path.join(directorio_graficos, f"{nombre_base_limpio}_{timestamp}.png")

        fig.savefig(nombre_archivo, bbox_inches='tight')
        print(f"Gráfico guardado en: {nombre_archivo}")
    except Exception as e:
        print(f"Error al guardar el gráfico {nombre_base}: {e}")
    finally:
        plt.close(fig) # MUY IMPORTANTE: Cerrar la figura para liberar memoria

def _filtrar_inventario_por_tupla(inventario, categoria, tipo_comida, skus_completamente_asignados):
    """
    Filtra inventario por tupla (categoría + tipo_comida).
    Excluye SKUs que ya fueron completamente asignados en tuplas anteriores.
    Si tipo_comida es None (productos no consumibles), filtra solo por categoría.
    """
    inventario_filtrado = []
    for lote in inventario:
        lote_categoria = str(lote.get("Categoria", "")).strip().upper()
        lote_tipo_comida = lote.get("Tipo Comida")
        
        if pd.isna(lote_tipo_comida) or lote_tipo_comida is None:
            lote_tipo_comida_str = None
        else:
            lote_tipo_comida_str = str(lote_tipo_comida).strip().upper()
        
        if lote_categoria != categoria:
            continue
        
        if tipo_comida is None:
            if lote_tipo_comida_str is not None:
                continue
        else:
            tipo_comida_str = str(tipo_comida).strip().upper()
            if lote_tipo_comida_str != tipo_comida_str:
                continue
        
        lote_id = lote.get("lote_id")
        sku = lote.get("SKU")
        
        if sku in skus_completamente_asignados:
            porciones_disp = lote.get("porciones_disponibles", 0)
            unidades_disp = lote.get("unidades_disponibles_orig", 0)
            ppu = lote.get("porciones_por_unidad", 0)
            if ppu > TOLERANCE:
                unidades_disp_calc = math.floor(porciones_disp / ppu)
            else:
                unidades_disp_calc = unidades_disp
            
            if porciones_disp <= TOLERANCE and unidades_disp_calc <= 0:
                continue
        
        inventario_filtrado.append(lote)
    
    return inventario_filtrado

def _lote_coincide_con_tupla(lote, categoria, tipo_comida):
    """
    Verifica si un lote coincide con la tupla (categoría + tipo_comida).
    Si tipo_comida es None (productos no consumibles), solo verifica categoría.
    """
    lote_categoria = str(lote.get("Categoria", "")).strip().upper()
    lote_tipo_comida = lote.get("Tipo Comida")
    
    if pd.isna(lote_tipo_comida) or lote_tipo_comida is None or str(lote_tipo_comida).strip() == "":
        lote_tipo_comida_str = None
    else:
        lote_tipo_comida_str = str(lote_tipo_comida).strip().upper()
    
    categoria_normalizada = str(categoria).strip().upper()
    
    if lote_categoria != categoria_normalizada:
        return False
    
    if tipo_comida is None or str(tipo_comida).strip() == "":
        return lote_tipo_comida_str is None
    else:
        tipo_comida_str = str(tipo_comida).strip().upper()
        return lote_tipo_comida_str == tipo_comida_str

def _actualizar_skus_completamente_asignados(inventario_trabajo, skus_completamente_asignados):
    """
    Actualiza el registro de SKUs completamente asignados basándose en el inventario de trabajo.
    Un SKU se considera completamente asignado si todas sus copias (lotes) tienen 0 porciones disponibles.
    """
    skus_por_lote = {}
    for lote in inventario_trabajo:
        sku = lote.get("SKU")
        lote_id = lote.get("lote_id")
        
        if sku not in skus_por_lote:
            skus_por_lote[sku] = []
        
        porciones_disp = lote.get("porciones_disponibles", 0)
        unidades_disp = lote.get("unidades_disponibles_orig", 0)
        ppu = lote.get("porciones_por_unidad", 0)
        
        if ppu > TOLERANCE:
            unidades_disp_calc = math.floor(porciones_disp / ppu)
        else:
            unidades_disp_calc = unidades_disp
        
        skus_por_lote[sku].append({
            "lote_id": lote_id,
            "porciones_disponibles": porciones_disp,
            "unidades_disponibles": unidades_disp_calc
        })
    
    for sku, lotes in skus_por_lote.items():
        todos_completamente_asignados = True
        for lote_info in lotes:
            if lote_info["porciones_disponibles"] > TOLERANCE or lote_info["unidades_disponibles"] > 0:
                todos_completamente_asignados = False
                break
        
        if todos_completamente_asignados and len(lotes) > 0:
            skus_completamente_asignados.add(sku)
        elif sku in skus_completamente_asignados:
            skus_completamente_asignados.remove(sku)

def _obtener_tuplas_ordenadas_por_assignment(demanda_porciones_data):
    """
    Extrae las tuplas (categoría + tipo_comida) de la demanda y las ordena por assignment_order.
    Retorna una lista de tuplas con formato: (tupla_key, categoria, tipo_comida, assignment_order, data_dem)
    """
    tuplas = []
    for tupla_key, data_dem in demanda_porciones_data.items():
        categoria = data_dem.get("categoria")
        tipo_comida = data_dem.get("tipo_comida")
        assignment_order = data_dem.get("assignment_order", 9999)
        
        tuplas.append((tupla_key, categoria, tipo_comida, assignment_order, data_dem))
    
    tuplas_ordenadas = sorted(tuplas, key=lambda x: (x[3], x[1], x[2] or ""))
    return tuplas_ordenadas

def _construir_clave_resumen(categoria, tipo_comida):
    categoria_norm = (categoria or "").strip().upper()
    if tipo_comida is None or str(tipo_comida).strip() == "":
        return categoria_norm
    return f"{categoria_norm} - {str(tipo_comida).strip().upper()}"

def _inicializar_resumen_demanda(demanda_data, fecha_inicio_periodo, num_dias_periodo, claves_permitidas=None):
    if not demanda_data or not isinstance(num_dias_periodo, int) or num_dias_periodo <= 0:
        return {}
    claves_validas = {str(k).strip().upper() for k in claves_permitidas} if claves_permitidas else None
    resumen = {}
    for key, data in demanda_data.items():
        key_normalizado = str(key).strip().upper()
        if claves_validas and key_normalizado not in claves_validas:
            continue
        categoria = data.get("categoria") or key_normalizado
        tipo_comida = data.get("tipo_comida")
        pattern = data.get("pattern", [])
        try:
            demanda_expandida = expandir_demanda_semanal(pattern, fecha_inicio_periodo, num_dias_periodo)
            requerido_total = float(sum(demanda_expandida)) if demanda_expandida else 0.0
        except Exception:
            requerido_total = 0.0
        resumen_key = _construir_clave_resumen(categoria, tipo_comida)
        if resumen_key not in resumen:
            resumen[resumen_key] = {
                "categoria": categoria,
                "tipo_comida": tipo_comida,
                "requerido": 0.0,
                "asignado": 0.0
            }
        resumen[resumen_key]["requerido"] += requerido_total
    return resumen

def _registrar_porciones_asignadas(resumen, categoria, tipo_comida, porciones):
    if porciones is None:
        return
    try:
        porciones_val = float(porciones)
    except (ValueError, TypeError):
        porciones_val = 0.0
    if porciones_val <= 0:
        return
    resumen_key = _construir_clave_resumen(categoria, tipo_comida)
    if resumen_key not in resumen:
        resumen[resumen_key] = {
            "categoria": categoria or resumen_key,
            "tipo_comida": tipo_comida,
            "requerido": 0.0,
            "asignado": 0.0
        }
    resumen[resumen_key]["asignado"] += porciones_val

def _imprimir_resumen_requerimientos(resumen):
    if not resumen:
        print("\nNo hay información para el resumen de requerimientos versus asignaciones.")
        return
    rows = []
    for clave, data in resumen.items():
        requerido = float(data.get("requerido", 0.0))
        asignado = float(data.get("asignado", 0.0))
        rows.append({
            "Tupla / Categoría": clave,
            "Categoria": data.get("categoria"),
            "Tipo Comida": data.get("tipo_comida") or "-",
            "Porciones Requeridas": round(requerido, 2),
            "Porciones Asignadas": round(asignado, 2),
            "Diferencia": round(requerido - asignado, 2)
        })
    df_resumen = pd.DataFrame(rows)
    df_resumen = df_resumen.sort_values(by=["Categoria", "Tipo Comida"])
    print("\n--- Requerimientos iniciales vs porciones asignadas ---")
    print(df_resumen.to_string(index=False))

def registrar_propuesta_simulation_en_bd(df_propuesta, center_id, simulation_id, db_credentials, ruta_queries, observations=None, dias_cobertura=None):
    """
    Registra la propuesta de simulación creando offer, simulation_offer y offer_items, SIN actualizar inventarios.
    
    Args:
        center_id: UUID del centro a procesar
        simulation_id: UUID de la simulación
    """
    print("\n--- REGISTRANDO PROPUESTA DE SIMULACIÓN EN BASE DE DATOS ---")
    if df_propuesta is None or df_propuesta.empty:
        print("No hay propuesta de simulación para registrar.")
        return None
    if not center_id:
        print("No se puede registrar la propuesta sin center_id.")
        return None
    if not simulation_id:
        print("No se puede registrar la propuesta sin simulation_id.")
        return None
    if 'warehouse_inventory_item_id' not in df_propuesta.columns:
        print("La propuesta no incluye warehouse_inventory_item_id; no se registrará en BD.")
        return None

    df_items = df_propuesta[['warehouse_inventory_item_id', 'unidades_asignadas']].copy()
    df_items = df_items.dropna(subset=['warehouse_inventory_item_id'])
    if df_items.empty:
        print("No hay items con warehouse_inventory_item_id para registrar.")
        return None

    df_items['unidades_asignadas'] = pd.to_numeric(df_items['unidades_asignadas'], errors='coerce').fillna(0).astype(int)
    df_items = df_items[df_items['unidades_asignadas'] > 0]
    if df_items.empty:
        print("Las unidades asignadas son cero; no se registrará oferta.")
        return None

    df_items_agrupados = df_items.groupby('warehouse_inventory_item_id', as_index=False)['unidades_asignadas'].sum()
    items_payload = []
    for _, row in df_items_agrupados.iterrows():
        warehouse_item_id = str(row['warehouse_inventory_item_id']).strip()
        if not warehouse_item_id:
            continue
        quantity = int(row['unidades_asignadas'])
        if quantity <= 0:
            continue
        items_payload.append({
            "warehouse_inventory_item_id": warehouse_item_id,
            "quantity": quantity
        })

    if not items_payload:
        print("No se construyó payload para registrar oferta.")
        return None

    query_path = os.path.join(ruta_queries, 'query_register_simulation_offer.sql')
    sql_query = leer_query_desde_archivo(query_path)
    if sql_query is None:
        print("No se encontró la query para registrar oferta de simulación.")
        return None

    days_covered_value = int(dias_cobertura) if dias_cobertura is not None else 0
    
    params = {
        'simulation_id': simulation_id,
        'center_id': center_id,
        'observations': observations or '',
        'offer_items': json.dumps(items_payload),
    }

    resultado = obtener_datos_desde_db(sql_query, db_credentials, "postgresql", params=params)
    if resultado.empty:
        print("La query de registro de oferta de simulación no retornó datos.")
        return None

    offer_id = resultado.iloc[0].get('offer_id')
    print(f"Oferta de simulación registrada exitosamente con ID: {offer_id}")
    return offer_id

def cargar_inventario_warehouse_por_ids_desde_db(db_credentials, ruta_queries, warehouse_inventory_item_ids, sku_equiv_portions_map, id_a_categoria_map, sku_a_categoria_id_map, tipo=None):
    """
    Carga inventario de warehouse desde la base de datos filtrado por IDs específicos.
    
    Args:
        warehouse_inventory_item_ids: Lista de UUIDs de warehouse_inventory_items
        tipo: "FOOD" para alimentos, "NON_FOOD" para no alimentos, None para ambos
    """
    try:
        query_path = os.path.join(ruta_queries, 'query_warehouse_inventory_by_ids.sql')
        sql_query = leer_query_desde_archivo(query_path)
        if sql_query is None:
            print("Error: No se pudo leer la query de warehouse por IDs.")
            return []
        
        # Convertir lista de UUIDs a array de PostgreSQL
        ids_array = [str(id) for id in warehouse_inventory_item_ids]
        params = {'warehouse_inventory_item_ids': json.dumps(ids_array)}
        df_warehouse = obtener_datos_desde_db(sql_query, db_credentials, "postgresql", params=params)
        if df_warehouse.empty:
            print("Advertencia: La consulta de Warehouse por IDs no devolvió datos.")
            return []
        
        if tipo:
            if tipo == "FOOD":
                df_warehouse = df_warehouse[df_warehouse["No es consumible"] == 0]
            elif tipo == "NON_FOOD":
                df_warehouse = df_warehouse[df_warehouse["No es consumible"] == 1]
        
        inventario_procesado = procesar_inventario_desde_df(df_warehouse, "warehouse", sku_equiv_portions_map)
        inventario_traducido = traducir_categorias_en_inventario(inventario_procesado, id_a_categoria_map, sku_a_categoria_id_map)
        return inventario_traducido
    except Exception as e:
        print(f"Error al cargar inventario warehouse por IDs desde BD: {e}")
        return []

def obtener_centros_por_grupos(db_credentials, ruta_queries, center_group_ids):
    """
    Obtiene todos los centros asociados a los grupos de centros especificados.
    
    Args:
        center_group_ids: Lista de UUIDs de center_groups
    
    Returns:
        DataFrame con columnas: id, name, beneficiarios, priority, sellos, canasta, despensa_social
    """
    try:
        query_path = os.path.join(ruta_queries, 'query_centers_by_groups.sql')
        sql_query = leer_query_desde_archivo(query_path)
        if sql_query is None:
            print("Error: No se pudo leer la query de centros por grupos.")
            return pd.DataFrame()
        
        # Convertir lista de UUIDs a array de PostgreSQL
        ids_array = [str(id) for id in center_group_ids]
        params = {'center_group_ids': json.dumps(ids_array)}
        df_centers = obtener_datos_desde_db(sql_query, db_credentials, "postgresql", params=params)
        if df_centers.empty:
            print("Advertencia: No se encontraron centros para los grupos especificados.")
            return pd.DataFrame()
        
        return df_centers
    except Exception as e:
        print(f"Error al obtener centros por grupos: {e}")
        return pd.DataFrame()

def proceso_log_omisiones(omitted_log_consolidado):
     # --- MANEJO FINAL DEL LOG DE OMISIONES ---
    print("\n--- Gestión del Log de Omisiones ---")
    if omitted_log_consolidado:
        df_omitted_consolidado = pd.DataFrame(omitted_log_consolidado)
        cols_log_display = ["Paso", "Fecha Consumo", "SKU", "Guia", "Source", "Fecha Vencimiento Original", "Razon Omision"]
        cols_log_existentes = [col for col in cols_log_display if col in df_omitted_consolidado.columns]

        print(f"Se registraron {len(df_omitted_consolidado)} eventos de omisión.")
        while True:
            # choice = input("¿Desea (1) Mostrar el log en pantalla o (2) Exportar a archivo TXT? (1/2, Enter para omitir): ")
            choice = '2'
            if choice == '1':
                print("\n--- Log de Omisiones Detallado ---")
                print("(Puede estar truncado en Colab si es muy largo)")
                if not df_omitted_consolidado.empty and cols_log_existentes:
                    print(df_omitted_consolidado[cols_log_existentes].to_string(index=False))
                elif not df_omitted_consolidado.empty:
                     print(df_omitted_consolidado.to_string(index=False))
                else:
                    print("El log de omisiones está vacío.")
                break
            elif choice == '2':
                log_filename = "log_omisiones.txt"
                try:
                    with open(log_filename, "w", encoding="utf-8") as f:
                        f.write(df_omitted_consolidado.to_string())
                    print(f"Log de omisiones exportado a '{log_filename}'.")
                    '''
                    try:
                        from google.colab import files
                        files.download(log_filename)
                    except ImportError:
                        print(" (Para descargar en Colab, ejecute este notebook en Google Colaboratory)")
                    '''    
                except Exception as e_export:
                    print(f"Error al exportar el log: {e_export}")
                break
            elif not choice:
                print("Visualización/exportación del log omitida.")
                break
            else:
                print("Opción no válida. Intente de nuevo.")
    else:
        print("No se registraron omisiones durante la asignación.")