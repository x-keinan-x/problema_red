import os
import sys

os.environ['MATPLOTLIB_BACKEND'] = 'Agg'

from fastapi import FastAPI, HTTPException, Depends, Header
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from Algoritmo_RED_2025 import main, main_rdt
from main_simulation import main_simulation

app = FastAPI(title="RED Algorithm API", version="1.0.0")

API_KEY = os.getenv("API_KEY")
if not API_KEY:
    raise ValueError("API_KEY is not configured in the .env file")


async def verify_api_key(x_api_key: str = Header(...)):
    """Validates the API key in the request header."""
    if x_api_key != API_KEY:
        raise HTTPException(
            status_code=401,
            detail="Invalid or missing API key"
        )
    return x_api_key


class AlgorithmRequest(BaseModel):
    request_id: str = Field(..., description="UUID of the supply request (center_supply_request)")
    center_id: str = Field(..., description="UUID of the center to process")
    flow: str = Field(..., description="Flow to execute: 'SAN_BERNARDO_WAREHOUSE' or 'RDT'")
    type: str = Field(..., description="Request type: 'FOOD' (food) or 'NON_FOOD' (non-food)")
    withdrawal_date: str = Field(..., description="Withdrawal date in dd-mm-yyyy format")
    days_covered: int = Field(..., description="Number of coverage days", gt=0)
    max_rdt_distance: Optional[float] = Field(
        None,
        description="Maximum distance for RDT in km (only for RDT flow, default 100)"
    )

class RDTAlgorithmRequest(BaseModel):
    offeror_store_id: str = Field(..., description="UUID of the offeror_store to process")
    type: str = Field(..., description="Request type: 'FOOD' (food) or 'NON_FOOD' (non-food)")
    max_rdt_distance: Optional[float] = Field(
        None,
        description="Maximum distance for RDT in km (only for RDT flow, default 100)"
    )

class RDTAlgorithmResponse(BaseModel):
    success: bool
    message: str
    offer_id: str

class AlgorithmResponse(BaseModel):
    success: bool
    message: str
    center_id: str
    flow: str
    offer_id: str


class SimulationRequest(BaseModel):
    simulation_id: str = Field(..., description="UUID of the simulation")
    center_group_ids: list[str] = Field(..., description="List of center group UUIDs")
    warehouse_inventory_item_ids: list[str] = Field(..., description="List of warehouse inventory item UUIDs")
    flow: str = Field(default="bodega", description="Flow to execute: 'bodega' or 'rdt'")
    type: Optional[str] = Field(None, description="Request type: 'FOOD' (food) or 'NON_FOOD' (non-food)")
    withdrawal_date: str = Field(..., description="Withdrawal date in dd-mm-yyyy format")
    days_covered: int = Field(default=10, description="Number of coverage days", gt=0)


class SimulationResponse(BaseModel):
    success: bool
    message: str
    simulation_id: str
    offer_ids: list[str]


@app.get("/")
def root():
    return {"message": "RED Algorithm API - Endpoints available at /run and /run-simulation"}


@app.post("/run", response_model=AlgorithmResponse)
def execute_algorithm(request: AlgorithmRequest, api_key: str = Depends(verify_api_key)):
    """
    Executes the RED algorithm with the provided parameters.
    
    - **request_id**: UUID of the supply request (center_supply_request)
    - **center_id**: UUID of the center to process
    - **flow**: "SAN_BERNARDO_WAREHOUSE" or "RDT"
    - **type**: "FOOD" (food) or "NON_FOOD" (non-food)
    - **withdrawal_date**: Date in dd-mm-yyyy format
    - **days_covered**: Number of days (must be > 0)
    """
    try:
        if request.flow.upper() not in ["SAN_BERNARDO_WAREHOUSE", "RDT"]:
            raise HTTPException(
                status_code=400,
                detail="Flow must be 'SAN_BERNARDO_WAREHOUSE' or 'RDT'"
            )
        
        if request.type.upper() not in ["FOOD", "NON_FOOD"]:
            raise HTTPException(
                status_code=400,
                detail="Type must be 'FOOD' or 'NON_FOOD'"
            )
        
        try:
            datetime.strptime(request.withdrawal_date, "%d-%m-%Y")
        except ValueError:
            raise HTTPException(
                status_code=400,
                detail="Invalid date format. Use dd-mm-yyyy"
            )

        flow = request.flow.upper()
        if flow == "SAN_BERNARDO_WAREHOUSE":
            flow = "bodega"
        elif flow == "RDT":
            flow = "rdt"
        
        offer_id = main(
            center_id=request.center_id,
            request_id=request.request_id,
            usar_bd=True,
            flujo=flow,
            tipo=request.type.upper(),
            fecha_retiro=request.withdrawal_date,
            dias_cobertura=request.days_covered,
            distancia_max_rdt=request.max_rdt_distance
        )
        
        print(f"DEBUG API: offer_id received from main(): {offer_id}, type: {type(offer_id)}")
        
        if not offer_id:
            raise HTTPException(
                status_code=400,
                detail="No se generó una propuesta"
            )
        
        offer_id_str = str(offer_id)
        
        return AlgorithmResponse(
            success=True,
            message="Algorithm executed successfully",
            center_id=request.center_id,
            flow=request.flow.upper(),
            offer_id=offer_id_str
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error executing algorithm: {str(e)}"
        )
    
@app.post("/run-rdt", response_model=AlgorithmResponse)
def execute_algorithm(request: RDTAlgorithmRequest, api_key: str = Depends(verify_api_key)):
    """
    Executes the RED algorithm with the provided parameters.
    
    - **request_id**: UUID of the supply request (center_supply_request)
    - **center_id**: UUID of the center to process
    - **flow**: "SAN_BERNARDO_WAREHOUSE" or "RDT"
    - **type**: "FOOD" (food) or "NON_FOOD" (non-food)
    - **withdrawal_date**: Date in dd-mm-yyyy format
    - **days_covered**: Number of days (must be > 0)
    """
    try:
        if request.type.upper() not in ["FOOD", "NON_FOOD"]:
            raise HTTPException(
                status_code=400,
                detail="Type must be 'FOOD' or 'NON_FOOD'"
            )
        
        offer_id = main_rdt(
            usar_bd=True,
            tipo=request.type.upper(),
            distancia_max_rdt=request.max_rdt_distance,
            offeror_store_id=request.offeror_store_id,
        )
        
        print(f"DEBUG API: offer_id received from main(): {offer_id}, type: {type(offer_id)}")
        
        if not offer_id:
            raise HTTPException(
                status_code=400,
                detail="No se generó una propuesta"
            )
        
        offer_id_str = str(offer_id)
        
        return RDTAlgorithmResponse(
            success=True,
            message="Algorithm executed successfully",
            offer_id=offer_id_str
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error executing algorithm: {str(e)}"
        )



@app.post("/run-simulation", response_model=SimulationResponse)
def execute_simulation(request: SimulationRequest, api_key: str = Depends(verify_api_key)):
    """
    Executes the RED algorithm simulation for multiple centers in parallel.
    
    - **simulation_id**: UUID of the simulation
    - **center_group_ids**: List of center group UUIDs
    - **warehouse_inventory_item_ids**: List of warehouse inventory item UUIDs to use
    - **flow**: "bodega" or "rdt" (default: "bodega")
    - **type**: "FOOD" (food) or "NON_FOOD" (non-food) (optional)
    - **withdrawal_date**: Date in dd-mm-yyyy format
    - **days_covered**: Number of coverage days (default: 10)
    """
    try:
        if request.flow.lower() not in ["bodega", "rdt"]:
            raise HTTPException(
                status_code=400,
                detail="Flow must be 'bodega' or 'rdt'"
            )
        
        if request.type and request.type.upper() not in ["FOOD", "NON_FOOD"]:
            raise HTTPException(
                status_code=400,
                detail="Type must be 'FOOD' or 'NON_FOOD'"
            )
        
        try:
            datetime.strptime(request.withdrawal_date, "%d-%m-%Y")
        except ValueError:
            raise HTTPException(
                status_code=400,
                detail="Invalid date format. Use dd-mm-yyyy"
            )
        
        if not request.center_group_ids:
            raise HTTPException(
                status_code=400,
                detail="center_group_ids cannot be empty"
            )
        
        if not request.warehouse_inventory_item_ids:
            raise HTTPException(
                status_code=400,
                detail="warehouse_inventory_item_ids cannot be empty"
            )
        
        flow = request.flow.lower()
        tipo = request.type.upper() if request.type else None
        
        offer_ids = main_simulation(
            simulation_id=request.simulation_id,
            center_group_ids=request.center_group_ids,
            warehouse_inventory_item_ids=request.warehouse_inventory_item_ids,
            db_credentials=None,  # Se obtendrá desde env
            flujo=flow,
            tipo=tipo,
            fecha_retiro=request.withdrawal_date,
            dias_cobertura=request.days_covered
        )
        
        offer_ids_str = [str(offer_id) for offer_id in offer_ids] if offer_ids else []
        
        return SimulationResponse(
            success=True,
            message=f"Simulation executed successfully. Created {len(offer_ids_str)} offers",
            simulation_id=request.simulation_id,
            offer_ids=offer_ids_str
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error executing simulation: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
