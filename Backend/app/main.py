from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from .routers import candidates, simulations, results, comparisons, ai  # <-- Added ai here

# Create tables in PostgreSQL
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Quantum-Assisted Battery Material Discovery API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(candidates.router)
app.include_router(simulations.router)
app.include_router(results.router)
app.include_router(comparisons.router)
app.include_router(ai.router)  # <-- Added this line

@app.get("/")
def read_root():
    return {"status": "Backend Connected"}