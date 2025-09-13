# API Specification - Gestor de Voluntarios

## 📋 Overview

RESTful API for the Volunteer and Shift Management System. This API provides endpoints for managing events, volunteers, shifts, and swap requests for church coordination.

### Base URL
```
Production: https://api.gestor-voluntarios.com/v1
Development: http://localhost:3001/api/v1
```

### Authentication
```http
Authorization: Bearer <jwt_token>
```

### Content Type
```http
Content-Type: application/json
Accept: application/json
```

## 🔧 Common Response Format

### Success Response
```json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully",
  "timestamp": "2024-01-20T10:30:00Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Email is required"
      }
    ]
  },
  "timestamp": "2024-01-20T10:30:00Z"
}
```

### Pagination
```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## 📅 Events API

### List Events
```http
GET /events
```

**Query Parameters:**
- `page` (integer, optional): Page number (default: 1)
- `limit` (integer, optional): Items per page (default: 20, max: 100)
- `status` (string, optional): Filter by status (`active`, `inactive`)
- `date_from` (string, optional): Filter events from date (YYYY-MM-DD)
- `date_to` (string, optional): Filter events to date (YYYY-MM-DD)
- `search` (string, optional): Search in name and description

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "evt_123",
      "name": "Servicio Dominical",
      "description": "Servicio principal de adoración",
      "date": "2024-01-21",
      "startTime": "09:00",
      "endTime": "11:30",
      "location": "Santuario Principal",
      "status": "active",
      "shiftsCount": 5,
      "volunteersCount": 12,
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

### Create Event
```http
POST /events
```

**Request Body:**
```json
{
  "name": "Servicio Dominical",
  "description": "Servicio principal de adoración",
  "date": "2024-01-21",
  "startTime": "09:00",
  "endTime": "11:30",
  "location": "Santuario Principal",
  "status": "active"
}
```

**Validation Rules:**
- `name`: Required, string, max 255 characters
- `description`: Optional, string, max 1000 characters
- `date`: Required, valid date (YYYY-MM-DD), not in the past
- `startTime`: Required, valid time (HH:mm)
- `endTime`: Required, valid time (HH:mm), must be after startTime
- `location`: Required, string, max 255 characters
- `status`: Optional, enum (`active`, `inactive`), default: `active`

### Get Event
```http
GET /events/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "evt_123",
    "name": "Servicio Dominical",
    "description": "Servicio principal de adoración",
    "date": "2024-01-21",
    "startTime": "09:00",
    "endTime": "11:30",
    "location": "Santuario Principal",
    "status": "active",
    "shifts": [
      {
        "id": "sft_456",
        "role": "Músico",
        "startTime": "08:30",
        "endTime": "11:30",
        "slots": 3,
        "assignedCount": 2
      }
    ],
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

### Update Event
```http
PUT /events/:id
```

**Request Body:** Same as Create Event

### Delete Event
```http
DELETE /events/:id
```

**Business Rules:**
- Cannot delete event with assigned volunteers
- Soft delete (status = 'deleted')

## 👥 Volunteers API

### List Volunteers
```http
GET /volunteers
```

**Query Parameters:**
- `page`, `limit`: Pagination
- `status` (string, optional): Filter by status
- `skills` (string, optional): Filter by skills (comma-separated)
- `availability` (string, optional): Filter by availability
- `search` (string, optional): Search in name and email

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "vol_123",
      "name": "María González",
      "email": "maria@iglesia.com",
      "phone": "+1234567890",
      "skills": ["Música", "Enseñanza"],
      "availability": ["Domingo", "Miércoles"],
      "status": "active",
      "assignedShifts": 3,
      "createdAt": "2024-01-10T10:00:00Z",
      "updatedAt": "2024-01-10T10:00:00Z"
    }
  ]
}
```

### Create Volunteer
```http
POST /volunteers
```

**Request Body:**
```json
{
  "name": "María González",
  "email": "maria@iglesia.com",
  "phone": "+1234567890",
  "skills": ["Música", "Enseñanza"],
  "availability": ["Domingo", "Miércoles"],
  "status": "active"
}
```

**Validation Rules:**
- `name`: Required, string, max 255 characters
- `email`: Required, valid email, unique
- `phone`: Optional, string, valid phone format
- `skills`: Optional, array of strings
- `availability`: Optional, array of strings
- `status`: Optional, enum (`active`, `inactive`), default: `active`

### Get Volunteer
```http
GET /volunteers/:id
```

### Update Volunteer
```http
PUT /volunteers/:id
```

### Delete Volunteer
```http
DELETE /volunteers/:id
```

**Business Rules:**
- Cannot delete volunteer with active shift assignments
- Soft delete (status = 'deleted')

### Export Volunteers
```http
GET /volunteers/export
```

**Query Parameters:**
- `format` (string, optional): Export format (`csv`, `xlsx`), default: `csv`
- `status` (string, optional): Filter by status

**Response:**
- Content-Type: `text/csv` or `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`
- Content-Disposition: `attachment; filename="volunteers_2024-01-20.csv"`

## ⏰ Shifts API

### List Shifts
```http
GET /shifts
```

**Query Parameters:**
- `page`, `limit`: Pagination
- `eventId` (string, optional): Filter by event
- `role` (string, optional): Filter by role
- `status` (string, optional): Filter by availability (`available`, `full`, `empty`)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "sft_123",
      "eventId": "evt_456",
      "event": {
        "id": "evt_456",
        "name": "Servicio Dominical",
        "date": "2024-01-21"
      },
      "role": "Músico",
      "startTime": "08:30",
      "endTime": "11:30",
      "slots": 3,
      "assignedVolunteers": [
        {
          "id": "vol_789",
          "name": "María González",
          "email": "maria@iglesia.com"
        }
      ],
      "availableSlots": 2,
      "requirements": "Experiencia en instrumentos",
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

### Create Shift
```http
POST /shifts
```

**Request Body:**
```json
{
  "eventId": "evt_456",
  "role": "Músico",
  "startTime": "08:30",
  "endTime": "11:30",
  "slots": 3,
  "requirements": "Experiencia en instrumentos"
}
```

**Validation Rules:**
- `eventId`: Required, valid event ID
- `role`: Required, string, max 255 characters
- `startTime`: Required, valid time (HH:mm)
- `endTime`: Required, valid time (HH:mm), must be after startTime
- `slots`: Required, integer, min 1, max 20
- `requirements`: Optional, string, max 1000 characters

### Get Shift
```http
GET /shifts/:id
```

### Update Shift
```http
PUT /shifts/:id
```

**Business Rules:**
- Cannot reduce slots below current assigned volunteers count

### Delete Shift
```http
DELETE /shifts/:id
```

### Assign Volunteer to Shift
```http
POST /shifts/:id/assign
```

**Request Body:**
```json
{
  "volunteerId": "vol_789"
}
```

**Validation Rules:**
- Volunteer must exist and be active
- Shift must have available slots
- Volunteer cannot be already assigned to this shift

### Unassign Volunteer from Shift
```http
DELETE /shifts/:id/assign/:volunteerId
```

## 🔄 Swap Requests API

### List Swap Requests
```http
GET /swap-requests
```

**Query Parameters:**
- `page`, `limit`: Pagination
- `status` (string, optional): Filter by status (`pending`, `approved`, `rejected`)
- `requesterId` (string, optional): Filter by requester
- `shiftId` (string, optional): Filter by shift

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "swr_123",
      "requester": {
        "id": "vol_456",
        "name": "María González",
        "email": "maria@iglesia.com"
      },
      "target": {
        "id": "vol_789",
        "name": "Juan Pérez",
        "email": "juan@iglesia.com"
      },
      "shift": {
        "id": "sft_321",
        "role": "Músico",
        "event": {
          "id": "evt_654",
          "name": "Servicio Dominical",
          "date": "2024-01-21"
        }
      },
      "reason": "Compromiso familiar",
      "status": "pending",
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z",
      "reviewedAt": null,
      "reviewedBy": null
    }
  ]
}
```

### Create Swap Request
```http
POST /swap-requests
```

**Request Body:**
```json
{
  "requesterId": "vol_456",
  "targetId": "vol_789",
  "shiftId": "sft_321",
  "reason": "Compromiso familiar"
}
```

**Validation Rules:**
- `requesterId`: Required, valid volunteer ID, must be assigned to shift
- `targetId`: Required, valid volunteer ID, must not be assigned to shift
- `shiftId`: Required, valid shift ID
- `reason`: Required, string, max 500 characters
- Requester and target must be different volunteers

### Get Swap Request
```http
GET /swap-requests/:id
```

### Update Swap Request Status
```http
PUT /swap-requests/:id
```

**Request Body:**
```json
{
  "status": "approved",
  "reviewNote": "Aprobado por coordinador"
}
```

**Validation Rules:**
- `status`: Required, enum (`approved`, `rejected`)
- `reviewNote`: Optional, string, max 500 characters
- Only pending requests can be updated

**Business Logic:**
- When approved: Automatically perform the volunteer swap
- When rejected: Send notification to requester

### Delete Swap Request
```http
DELETE /swap-requests/:id
```

**Business Rules:**
- Only pending requests can be deleted
- Only requester or admin can delete

## 📊 Analytics API

### Dashboard Stats
```http
GET /analytics/dashboard
```

**Response:**
```json
{
  "success": true,
  "data": {
    "events": {
      "total": 25,
      "active": 15,
      "thisMonth": 8
    },
    "volunteers": {
      "total": 120,
      "active": 95,
      "newThisMonth": 12
    },
    "shifts": {
      "total": 180,
      "filled": 145,
      "fillRate": 80.6
    },
    "swapRequests": {
      "pending": 5,
      "thisMonth": 23,
      "approvalRate": 78.3
    }
  }
}
```

### Volunteer Utilization
```http
GET /analytics/volunteers/utilization
```

**Query Parameters:**
- `period` (string, optional): Time period (`week`, `month`, `quarter`), default: `month`
- `eventId` (string, optional): Filter by specific event

## 🔐 Authentication API

### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "admin@iglesia.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_123",
      "name": "Admin User",
      "email": "admin@iglesia.com",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600
  }
}
```

### Refresh Token
```http
POST /auth/refresh
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Logout
```http
POST /auth/logout
```

## 📝 Error Codes

### HTTP Status Codes
- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `422` - Unprocessable Entity
- `429` - Too Many Requests
- `500` - Internal Server Error

### Application Error Codes
- `VALIDATION_ERROR` - Input validation failed
- `NOT_FOUND` - Resource not found
- `DUPLICATE_ENTRY` - Unique constraint violation
- `INSUFFICIENT_PERMISSIONS` - User lacks required permissions
- `BUSINESS_RULE_VIOLATION` - Business logic constraint violated
- `EXTERNAL_SERVICE_ERROR` - Third-party service error
- `RATE_LIMIT_EXCEEDED` - API rate limit exceeded

## 🗄️ Database Schema (PostgreSQL)

### Events Table
```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  location VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Volunteers Table
```sql
CREATE TABLE volunteers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50),
  skills JSONB DEFAULT '[]',
  availability JSONB DEFAULT '[]',
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Shifts Table
```sql
CREATE TABLE shifts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  role VARCHAR(255) NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  slots INTEGER NOT NULL CHECK (slots > 0),
  requirements TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Shift Assignments Table
```sql
CREATE TABLE shift_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shift_id UUID REFERENCES shifts(id) ON DELETE CASCADE,
  volunteer_id UUID REFERENCES volunteers(id) ON DELETE CASCADE,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(shift_id, volunteer_id)
);
```

### Swap Requests Table
```sql
CREATE TABLE swap_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID REFERENCES volunteers(id) ON DELETE CASCADE,
  target_id UUID REFERENCES volunteers(id) ON DELETE CASCADE,
  shift_id UUID REFERENCES shifts(id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  review_note TEXT,
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🚀 Implementation Notes

### Technology Stack
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL 14+
- **ORM**: Prisma or TypeORM
- **Authentication**: JWT
- **Validation**: Joi or Zod
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest + Supertest

### Security Considerations
- JWT tokens with short expiration (1 hour)
- Refresh tokens for seamless re-authentication
- Rate limiting (100 requests per minute per IP)
- Input sanitization and validation
- SQL injection prevention through parameterized queries
- CORS configuration for frontend domains
- Helmet.js for security headers

### Performance Optimizations
- Database indexing on frequently queried fields
- Pagination for large datasets
- Caching with Redis for frequently accessed data
- Connection pooling for database connections
- Compression middleware for API responses

### Monitoring and Logging
- Request/response logging with Winston
- Error tracking with Sentry
- Performance monitoring with New Relic
- Health check endpoints
- Metrics collection for API usage

---

**API Version**: 1.0.0  
**Last Updated**: January 2024  
**Contact**: api-support@gestor-voluntarios.com