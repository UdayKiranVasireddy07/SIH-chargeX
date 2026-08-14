from pydantic import BaseModel, Field
from typing import List, Optional

# --- Candidate Schemas ---
class GeometryPoint(BaseModel):
    atom: str
    x: float
    y: float
    z: float

class CandidateResponse(BaseModel):
    id: str
    name: str
    formula: str
    bond: str
    electrons: int
    orbitals: int
    qubits: int
    reference: float
    supported: bool
    tag: str
    geometry: List[GeometryPoint]
    blurb: str

    class Config:
        from_attributes = True

# --- Simulation Schemas (Strict PRD Contract) ---
class SimulationCreate(BaseModel):
    candidate_id: str
    ansatz: str
    optimizer: str
    max_iterations: int = Field(..., gt=0, description="Iteration limit must be greater than zero.")
    backend: str
    noise_enabled: bool = False

class SimulationResponse(BaseModel):
    simulation_id: str
    status: str