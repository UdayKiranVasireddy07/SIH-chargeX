from sqlalchemy import Column, String, Integer, Float, Boolean, ForeignKey, JSON
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()

class Candidate(Base):
    __tablename__ = "candidates"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    bond = Column(String)
    formula = Column(String, nullable=False)
    description = Column(String)
    electrons = Column(Integer)
    orbitals = Column(Integer)
    qubits = Column(Integer)
    reference = Column(Float)
    supported = Column(Boolean, default=True)
    tag = Column(String)
    geometry = Column(JSON) # Storing the atomic coordinates
    blurb = Column(String)

    simulations = relationship("Simulation", back_populates="candidate")

class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(String, primary_key=True, index=True)
    candidate_id = Column(String, ForeignKey("candidates.id"))
    status = Column(String, nullable=False) # e.g., QUEUED, RUNNING, COMPLETED
    ansatz = Column(String, nullable=False)
    optimizer = Column(String, nullable=False)
    max_iterations = Column(Integer, nullable=False)
    backend = Column(String, nullable=False)
    noise_enabled = Column(Boolean, default=False)
    
    candidate = relationship("Candidate", back_populates="simulations")
    # Links to the QuantumResult table using back_populates="simulation"
    result = relationship("QuantumResult", back_populates="simulation", uselist=False)

class QuantumResult(Base):
    __tablename__ = "quantum_results"

    id = Column(String, primary_key=True, index=True)
    simulation_id = Column(String, ForeignKey("simulations.id"))
    ground_state_energy = Column(Float, nullable=False)
    qubit_count = Column(Integer, nullable=False)
    iteration_count = Column(Integer, nullable=False)
    converged = Column(Boolean, default=True)
    curve = Column(JSON, nullable=False)
    
    # New dynamic recommendation fields
    voltage = Column(Float, nullable=True)             
    recommended_product = Column(String, nullable=True)  
    product_fit_score = Column(Float, nullable=True)     

    # Correctly links back to the Simulation table using back_populates="result"
    simulation = relationship("Simulation", back_populates="result")