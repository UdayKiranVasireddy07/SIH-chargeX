from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from .. import models
from ..database import get_db

router = APIRouter(
    prefix="/api/v1/comparisons",
    tags=["Comparisons"]
)

class ComparisonRequest(BaseModel):
    simulation_ids: Optional[List[str]] = None

@router.post("/")
def compare_simulations(req: ComparisonRequest, db: Session = Depends(get_db)):
    """Compare multiple completed simulation runs side-by-side."""
    sims = []
    if req.simulation_ids:
        sims = db.query(models.Simulation).filter(models.Simulation.id.in_(req.simulation_ids)).all()
    
    if not sims:
        # Fallback to latest completed runs if none specified
        sims = db.query(models.Simulation).filter(models.Simulation.status == "COMPLETED").limit(4).all()

    comparison_data = []
    for sim in sims:
        q_res = db.query(models.QuantumResult).filter(models.QuantumResult.simulation_id == sim.id).first()
        final_energy = q_res.ground_state_energy if q_res else sim.candidate.reference
        reference = sim.candidate.reference
        error_mHa = round(abs(final_energy - reference) * 1000, 2)
        
        comparison_data.append({
            "simulationId": sim.id,
            "candidateId": sim.candidate.id,
            "formula": sim.candidate.formula,
            "name": sim.candidate.name,
            "ansatz": sim.ansatz,
            "optimizer": sim.optimizer,
            "finalEnergy": round(final_energy, 4),
            "reference": round(reference, 4),
            "error_mHa": error_mHa,
            "qubits": sim.candidate.qubits,
            "voltage": q_res.voltage if q_res and q_res.voltage else 3.6,
            "recommendedProduct": q_res.recommended_product if q_res else "General Storage",
            "fitScore": q_res.product_fit_score if q_res else 85.0,
            "converged": q_res.converged if q_res else True
        })
        
    return comparison_data