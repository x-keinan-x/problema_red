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

from datetime import datetime, date
from concurrent.futures import ThreadPoolExecutor, as_completed

from utils import (
    get_db_credentials_from_env,
    limpiar_directorio_graficos,
)

from Algoritmo_RED_2025 import main

from utils import obtener_centros_por_grupos


def main_simulation(simulation_id, center_group_ids, warehouse_inventory_item_ids, db_credentials=None, flujo="bodega", tipo=None, fecha_retiro=None, dias_cobertura=None):
    """
    Función principal para ejecutar simulaciones.
    Ejecuta el algoritmo para cada centro de los grupos especificados, usando solo los warehouse_inventory_items indicados.
    Las ofertas se registran como simulation_offers sin actualizar inventarios reales.
    
    Args:
        simulation_id: UUID de la simulación
        center_group_ids: Lista de UUIDs de center_groups
        warehouse_inventory_item_ids: Lista de UUIDs de warehouse_inventory_items a usar
        db_credentials: Diccionario con credenciales de BD {'user', 'password', 'host', 'port', 'dbname'}
        flujo: "bodega" o "rdt" (default: "bodega")
        tipo: "FOOD" para alimentos, "NON_FOOD" para no alimentos, None para ambos
        fecha_retiro: String en formato "dd-mm-yyyy" (opcional, si no se pasa usa hoy)
        dias_cobertura: Número de días de cobertura (opcional, si no se pasa usa 10)
    
    Returns:
        Lista de offer_ids creados, o lista vacía si no se creó ninguna propuesta
    """
    # --- Configuración Inicial ---
    limpiar_directorio_graficos()
    ruta_base_drive = os.path.dirname(os.path.abspath(__file__))   # .../python
    ruta_queries = os.path.join(ruta_base_drive, '..', 'queries')
    ruta_queries = os.path.abspath(ruta_queries)

    
    if not db_credentials:
        print("Configurando conexión a PostgreSQL...")
        try:
            db_credentials = get_db_credentials_from_env()
        except ValueError as e:
            print(f"Error: {e}")
            return []
    
    print(f"\n=== INICIANDO SIMULACIÓN (Simulation ID: {simulation_id}) ===\n")
    print(f"Grupos de centros: {center_group_ids}")
    print(f"Items de inventario: {len(warehouse_inventory_item_ids)} items\n")
    
    # Obtener todos los centros de los grupos
    print("Obteniendo centros de los grupos...")
    df_centers = obtener_centros_por_grupos(db_credentials, ruta_queries, center_group_ids)
    if df_centers.empty:
        print("No se encontraron centros para procesar.")
        return []
    
    print(f"Se encontraron {len(df_centers)} centros para procesar.\n")
    
    # Configurar parámetros de fecha y días
    if fecha_retiro:
        try:
            fecha_retiro_dt = datetime.strptime(fecha_retiro, "%d-%m-%Y").date()
        except ValueError:
            print(f"Error: Formato de fecha inválido. Usando fecha actual.")
            fecha_retiro_dt = date.today()
    else:
        fecha_retiro_dt = date.today()
    
    num_dias = int(dias_cobertura) if dias_cobertura is not None else 10
    
    # Función auxiliar para procesar un centro
    def procesar_centro(row_data):
        idx, row = row_data
        center_id = str(row['id'])
        center_name = row.get('name', 'Sin nombre')
        
        print(f"\n{'='*80}")
        print(f"PROCESANDO CENTRO {idx + 1}/{len(df_centers)}: {center_name} (ID: {center_id})")
        print(f"{'='*80}\n")
        
        try:
            # Ejecutar el algoritmo principal con parámetros de simulación
            result_offer_id = main(
                center_id=center_id,
                db_credentials=db_credentials,
                usar_bd=True,
                flujo=flujo,
                tipo=tipo,
                fecha_retiro=fecha_retiro_dt.strftime("%d-%m-%Y"),
                dias_cobertura=num_dias,
                is_simulation=True,
                simulation_id=simulation_id,
                warehouse_inventory_item_ids=warehouse_inventory_item_ids
            )
            
            if result_offer_id:
                print(f"✓ Oferta de simulación creada para centro {center_name}: {result_offer_id}")
                return result_offer_id
            else:
                print(f"⚠ No se creó oferta para el centro {center_name}")
                return None
            
        except Exception as e:
            print(f"✗ Error al procesar centro {center_name}: {e}")
            import traceback
            traceback.print_exc()
            return None
    
    # Procesar centros en paralelo
    print(f"\n=== INICIANDO PROCESAMIENTO EN PARALELO DE {len(df_centers)} CENTROS ===\n")
    offer_ids_creados = []
    
    # Usar ThreadPoolExecutor para ejecutar en paralelo
    # Ejecutar todos los centros en paralelo (sin límite de workers)
    max_workers = len(df_centers)
    
    with ThreadPoolExecutor(max_workers=max_workers) as executor:
        # Enviar todas las tareas
        future_to_center = {
            executor.submit(procesar_centro, (idx, row)): (idx, row) 
            for idx, row in df_centers.iterrows()
        }
        
        # Recopilar resultados conforme se completan
        for future in as_completed(future_to_center):
            idx, row = future_to_center[future]
            center_name = row.get('name', 'Sin nombre')
            try:
                result_offer_id = future.result()
                if result_offer_id:
                    offer_ids_creados.append(result_offer_id)
            except Exception as e:
                print(f"✗ Error al obtener resultado del centro {center_name}: {e}")
    
    print(f"\n=== SIMULACIÓN COMPLETADA ===")
    print(f"Ofertas creadas: {len(offer_ids_creados)}")
    return offer_ids_creados