import os
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# from backend.routes import user


# App.
app = FastAPI()

# Include all routes
# app.include_router(adm.router)


#Middleware for React server
origins = os.getenv("CORS_ALLOWED_ORIGINS", "").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Run.
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)