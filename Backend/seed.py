from app.database import SessionLocal, engine
from app.models import Base, Candidate

# Ensure tables are created
Base.metadata.create_all(bind=engine)

def seed_db():
    db = SessionLocal()
    # Only seed if the table is empty
    if db.query(Candidate).count() == 0:
        candidates = [
            Candidate(
                id='h2',
                name='Dihydrogen',
                formula='H₂',
                bond='0.735 Å',
                electrons=2,
                orbitals=2,
                qubits=4,
                reference=-1.1373,
                supported=True,
                tag='Benchmark',
                geometry=[
                    {"atom": "H", "x": 0, "y": 0, "z": 0},
                    {"atom": "H", "x": 0, "y": 0, "z": 0.735}
                ],
                blurb="The canonical two-electron benchmark. Small enough to reach chemical accuracy on a statevector simulator, making it the reference point for validating the VQE pipeline end to end."
            ),
            Candidate(
                id='lih',
                name='Lithium hydride',
                formula='LiH',
                bond='1.595 Å',
                electrons=4,
                orbitals=6,
                qubits=6,
                reference=-7.8823,
                supported=True,
                tag='Model electrode',
                geometry=[
                    {"atom": "Li", "x": 0, "y": 0, "z": 0},
                    {"atom": "H", "x": 0, "y": 0, "z": 1.595}
                ],
                blurb="A frozen-core active-space model relevant to lithium chemistry. Demonstrates the mapping on a system with more orbitals while remaining tractable under simulation."
            ),
            Candidate(
                id='beh2',
                name='Beryllium hydride',
                formula='BeH₂',
                bond='1.330 Å',
                electrons=6,
                orbitals=7,
                qubits=14,
                reference=-15.5951,
                supported=True,
                tag='Stretch target',
                geometry=[
                    {"atom": "H", "x": 0, "y": 0, "z": -1.33},
                    {"atom": "Be", "x": 0, "y": 0, "z": 0},
                    {"atom": "H", "x": 0, "y": 0, "z": 1.33}
                ],
                blurb="A linear triatomic that pushes qubit count upward. Included to show how resource requirements scale — and where honest limits of the demonstration begin."
            )
        ]
        db.add_all(candidates)
        db.commit()
        print("Database successfully seeded with benchmark candidates.")
    else:
        print("Database already contains candidates. Skipping seed.")
    db.close()

if __name__ == "__main__":
    seed_db()