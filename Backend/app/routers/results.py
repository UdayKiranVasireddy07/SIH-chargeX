from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models
from ..database import get_db

router = APIRouter(
    prefix="/api/v1/simulations",
    tags=["Results"]
)

@router.get("/{simulation_id}/results")
def get_simulation_results(simulation_id: str, db: Session = Depends(get_db)):
    """Retrieve the final scientific outcome of a completed simulation."""
    
    # 1. Verify the simulation exists
    sim = db.query(models.Simulation).filter(models.Simulation.id == simulation_id).first()
    if not sim:
        raise HTTPException(status_code=404, detail="Simulation not found")
        
    # 2. Prevent fetching results if it is still running
    if sim.status not in ["COMPLETED", "ITERATION_LIMIT_REACHED"]:
        raise HTTPException(status_code=400, detail=f"Results not available. Current status: {sim.status}")
        
    # 3. Fetch the quantum result from the database
    result = db.query(models.QuantumResult).filter(models.QuantumResult.simulation_id == simulation_id).first()
    if not result:
        raise HTTPException(status_code=404, detail="Result data not found for this simulation")
        
    # 4. Fetch the candidate to provide the classical reference value
    candidate = db.query(models.Candidate).filter(models.Candidate.id == sim.candidate_id).first()
    
    # 5. Return the exact JSON structure the React frontend expects
    return {
        "candidateId": candidate.id,
        "config": {
            "ansatz": sim.ansatz,
            "optimizer": sim.optimizer,
            "iterations": sim.max_iterations,
            "backend": sim.backend,
            "noise": sim.noise_enabled
        },
        "finalEnergy": result.ground_state_energy,
        "reference": candidate.reference,
        "converged": result.converged,
        "iterations": result.iteration_count,
        "qubits": result.qubit_count,
        "curve": result.curve
    }