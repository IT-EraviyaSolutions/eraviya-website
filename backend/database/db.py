import os
from dotenv import load_dotenv 
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.ext.declarative import declarative_base



load_dotenv()


# Determine the server based on the environment
SERVER = 'db' if os.getenv('ENVIRONMENT') == 'production' else 'localhost'

# Construct the database URL
DATABASE_URL = f"postgresql://{os.getenv('POSTGRES_USER')}:{os.getenv('POSTGRES_PASSWORD')}@{SERVER}/{os.getenv('POSTGRES_DB')}"

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
class Database:
  def __get_session():
    db = SessionLocal()
    try:
      yield db
    finally:
      db.close()

  def get_instance() -> Session:
    return next(Database.__get_session())