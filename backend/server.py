from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
client = AsyncIOMotorClient(mongo_url)
db_name = os.environ.get('DB_NAME', 'school_db')
db = client[db_name]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# --- Models ---

class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactInquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    subject: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    subject: Optional[str] = None
    message: str

class AdmissionApplication(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    parentName: str
    studentName: str
    email: EmailStr
    phone: str
    studentAge: Optional[str] = None
    grade: str
    message: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class AdmissionCreate(BaseModel):
    parentName: str
    studentName: str
    email: EmailStr
    phone: str
    studentAge: Optional[str] = None
    grade: str
    message: Optional[str] = None


# --- Routes ---

@api_router.get("/")
async def root():
    return {"message": "Hello World"}

# Status Checks
@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]


# Contact Form
@api_router.post("/contact", response_model=ContactInquiry)
async def submit_contact(input: ContactCreate):
    try:
        contact_dict = input.dict()
        contact_obj = ContactInquiry(**contact_dict)
        await db.inquiries.insert_one(contact_obj.dict())
        logger.info(f"New contact inquiry from {input.email}")
        return contact_obj
    except Exception as e:
        logger.error(f"Error submitting contact form: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")

# Admission Form
@api_router.post("/admissions", response_model=AdmissionApplication)
async def submit_admission(input: AdmissionCreate):
    try:
        admission_dict = input.dict()
        admission_obj = AdmissionApplication(**admission_dict)
        await db.admissions.insert_one(admission_obj.dict())
        logger.info(f"New admission application for {input.studentName}")
        return admission_obj
    except Exception as e:
        logger.error(f"Error submitting admission form: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")


# Include the router in the main app
app.include_router(api_router)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
