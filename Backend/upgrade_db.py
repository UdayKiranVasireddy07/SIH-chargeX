from sqlalchemy import text
from app.database import SessionLocal

def upgrade_database():
    db = SessionLocal()
    try:
        # Surgically inject the missing columns into PostgreSQL
        db.execute(text("ALTER TABLE quantum_results ADD COLUMN voltage FLOAT;"))
        db.execute(text("ALTER TABLE quantum_results ADD COLUMN recommended_product VARCHAR;"))
        db.execute(text("ALTER TABLE quantum_results ADD COLUMN product_fit_score FLOAT;"))
        db.commit()
        print("✅ Success: New recommendation columns added to PostgreSQL!")
    except Exception as e:
        print(f"⚠️ Note: Columns might already exist or there was an error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    upgrade_database()