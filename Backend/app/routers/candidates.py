from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas
from ..database import get_db

router = APIRouter(
    prefix="/api/v1/candidates",
    tags=["Candidates"]
)

@router.get("/", response_model=List[schemas.CandidateResponse])
def get_candidates(db: Session = Depends(get_db)):
    """Retrieve the available computational candidates."""
    candidates = db.query(models.Candidate).all()
    return candidates

@router.get("/{candidate_id}", response_model=schemas.CandidateResponse)
def get_candidate(candidate_id: str, db: Session = Depends(get_db)):
    """Retrieve candidate information including structure and geometry."""
    candidate = db.query(models.Candidate).filter(models.Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return candidate