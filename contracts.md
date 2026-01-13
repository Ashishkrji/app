# API Contracts

## Overview
This document defines the API contracts between the React frontend and FastAPI backend for the International Public School website.

## Data Models

### 1. Contact Inquiry
Collection: `inquiries`
| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | Full name of the inquirer |
| `email` | string | Yes | Email address |
| `phone` | string | Yes | Phone number |
| `subject` | string | No | Subject of inquiry |
| `message` | string | Yes | Content of the message |
| `createdAt` | datetime | Auto | Timestamp of submission |

### 2. Admission Application
Collection: `admissions`
| Field | Type | Required | Description |
|---|---|---|---|
| `parentName` | string | Yes | Name of parent/guardian |
| `studentName` | string | Yes | Name of the student |
| `email` | string | Yes | Contact email |
| `phone` | string | Yes | Contact phone |
| `studentAge` | string | No | Age of student |
| `grade` | string | Yes | Class applying for (e.g., '5') |
| `message` | string | No | Additional comments |
| `createdAt` | datetime | Auto | Timestamp of submission |

## Endpoints

### POST /api/contact
**Description:** Submit a general contact inquiry.
**Request Body:** JSON object matching `Contact Inquiry` model.
**Response:**
- `200 OK`: `{ "message": "Inquiry submitted successfully", "id": "..." }`
- `422 Unprocessable Entity`: Validation error.

### POST /api/admissions
**Description:** Submit an admission inquiry/application.
**Request Body:** JSON object matching `Admission Application` model.
**Response:**
- `200 OK`: `{ "message": "Application submitted successfully", "id": "..." }`
- `422 Unprocessable Entity`: Validation error.

## Notes
- Frontend accesses backend via `process.env.REACT_APP_BACKEND_URL`
- All dates are stored in UTC.
