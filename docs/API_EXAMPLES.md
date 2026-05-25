# API Testing Examples - Lab Experiment System

## 🚀 Base URL
```
http://localhost:8080/api
```

## 🔐 Authentication API

### Login
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin"
}
```

**Response (200 OK):**
```json
{
  "token": "dummy-jwt-token-for-testing",
  "type": "Bearer",
  "expiresIn": 86400000
}
```

**Response (400 Bad Request):**
```json
{}
```

**Curl Command:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin"}'
```

---

## 👥 Students API

### Get All Students
**GET** `/api/students`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "usn": "CS001",
    "name": "Alice Johnson",
    "createdAt": "2024-05-02T10:00:00",
    "updatedAt": "2024-05-02T10:00:00"
  }
]
```

**Curl Command:**
```bash
curl -X GET http://localhost:8080/api/students
```

### Get Student by ID
**GET** `/api/students/{id}`

**Curl Command:**
```bash
curl -X GET http://localhost:8080/api/students/1
```

### Create Student
**POST** `/api/students`

**Request Body:**
```json
{
  "usn": "CS002",
  "name": "Bob Smith"
}
```

**Response (200 OK):**
```json
{
  "id": 2,
  "usn": "CS002",
  "name": "Bob Smith",
  "createdAt": "2024-05-02T10:30:00",
  "updatedAt": "2024-05-02T10:30:00"
}
```

**Curl Command:**
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"usn": "CS002", "name": "Bob Smith"}'
```

### Update Student
**PUT** `/api/students/{id}`

**Request Body:**
```json
{
  "usn": "CS002",
  "name": "Bob Smith Jr."
}
```

**Curl Command:**
```bash
curl -X PUT http://localhost:8080/api/students/2 \
  -H "Content-Type: application/json" \
  -d '{"usn": "CS002", "name": "Bob Smith Jr."}'
```

### Delete Student
**DELETE** `/api/students/{id}`

**Curl Command:**
```bash
curl -X DELETE http://localhost:8080/api/students/2
```

---

## 🧪 Experiments API

### Get All Experiments
**GET** `/api/experiments`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Data Structures Implementation",
    "createdAt": "2024-05-02T10:00:00",
    "updatedAt": "2024-05-02T10:00:00"
  }
]
```

**Curl Command:**
```bash
curl -X GET http://localhost:8080/api/experiments
```

### Create Experiment
**POST** `/api/experiments`

**Request Body:**
```json
{
  "name": "Algorithm Analysis"
}
```

**Curl Command:**
```bash
curl -X POST http://localhost:8080/api/experiments \
  -H "Content-Type: application/json" \
  -d '{"name": "Algorithm Analysis"}'
```

---

## 🎯 Assignments API

### Get All Assignments
**GET** `/api/assignments`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "student": {
      "id": 1,
      "usn": "CS001",
      "name": "Alice Johnson"
    },
    "experiment": {
      "id": 1,
      "name": "Data Structures Implementation"
    },
    "assignedAt": "2024-05-02T11:00:00"
  }
]
```

**Curl Command:**
```bash
curl -X GET http://localhost:8080/api/assignments
```

### Generate Random Assignments
**POST** `/api/assignments/generate`

**Response (200 OK):**
```json
[
  {
    "id": 2,
    "student": {
      "id": 2,
      "usn": "CS002",
      "name": "Bob Smith"
    },
    "experiment": {
      "id": 2,
      "name": "Algorithm Analysis"
    },
    "assignedAt": "2024-05-02T11:30:00"
  }
]
```

**Curl Command:**
```bash
curl -X POST http://localhost:8080/api/assignments/generate
```

### Get Assignment Distribution
**GET** `/api/assignments/distribution`

**Response (200 OK):**
```json
{
  "1": 3,
  "2": 2,
  "3": 1
}
```

**Curl Command:**
```bash
curl -X GET http://localhost:8080/api/assignments/distribution
```

---

## 📊 Marks API

### Get All Marks
**GET** `/api/marks`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "student": {
      "id": 1,
      "usn": "CS001",
      "name": "Alice Johnson"
    },
    "writeup": 85,
    "execution": 90,
    "viva": 88,
    "total": 263,
    "createdAt": "2024-05-02T12:00:00",
    "updatedAt": "2024-05-02T12:00:00"
  }
]
```

**Curl Command:**
```bash
curl -X GET http://localhost:8080/api/marks
```

### Create/Update Marks
**POST** `/api/marks/student/{studentId}`

**Request Body:**
```json
{
  "writeup": 85,
  "execution": 90,
  "viva": 88
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "student": {
    "id": 1,
    "usn": "CS001",
    "name": "Alice Johnson"
  },
  "writeup": 85,
  "execution": 90,
  "viva": 88,
  "total": 263,
  "createdAt": "2024-05-02T12:00:00",
  "updatedAt": "2024-05-02T12:00:00"
}
```

**Curl Command:**
```bash
curl -X POST http://localhost:8080/api/marks/student/1 \
  -H "Content-Type: application/json" \
  -d '{"writeup": 85, "execution": 90, "viva": 88}'
```

### Get Marks Statistics
**GET** `/api/marks/statistics`

**Response (200 OK):**
```json
{
  "averageTotal": 245.5,
  "totalMarksCount": 10
}
```

**Curl Command:**
```bash
curl -X GET http://localhost:8080/api/marks/statistics
```

---

## 🧪 Postman Collection

You can import this collection into Postman:

```json
{
  "info": {
    "name": "Lab Experiment System API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"username\": \"admin\",\n  \"password\": \"admin\"\n}"
            },
            "url": {
              "raw": "http://localhost:8080/api/auth/login"
            }
          }
        }
      ]
    },
    {
      "name": "Students",
      "item": [
        {
          "name": "Get All Students",
          "request": {
            "method": "GET",
            "url": {
              "raw": "http://localhost:8080/api/students"
            }
          }
        },
        {
          "name": "Create Student",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"usn\": \"CS003\",\n  \"name\": \"Charlie Brown\"\n}"
            },
            "url": {
              "raw": "http://localhost:8080/api/students"
            }
          }
        }
      ]
    }
  ]
}
```

---

## 🔍 Testing Checklist

### Prerequisites
- [ ] PostgreSQL database is running
- [ ] Database `lab_system` is created
- [ ] Backend application is started
- [ ] Frontend is running on localhost:5173

### Basic API Tests
1. **Authentication**
   - [ ] Login with correct credentials (admin/admin)
   - [ ] Login with incorrect credentials returns 400

2. **Students API**
   - [ ] GET /api/students returns empty array initially
   - [ ] POST /api/students creates new student
   - [ ] GET /api/students/{id} returns created student
   - [ ] PUT /api/students/{id} updates student
   - [ ] DELETE /api/students/{id} deletes student

3. **Experiments API**
   - [ ] GET /api/experiments returns empty array initially
   - [ ] POST /api/experiments creates new experiment
   - [ ] GET /api/experiments/{id} returns created experiment

4. **Assignments API**
   - [ ] GET /api/assignments returns empty initially
   - [ ] POST /api/assignments/generate creates assignments
   - [ ] GET /api/assignments shows generated assignments
   - [ ] GET /api/assignments/distribution shows distribution

5. **Marks API**
   - [ ] GET /api/marks returns empty initially
   - [ ] POST /api/marks/student/{id} creates marks
   - [ ] GET /api/marks shows created marks
   - [ ] GET /api/marks/statistics shows statistics

### Integration Tests
- [ ] Frontend can login successfully
- [ ] Frontend can create students
- [ ] Frontend can create experiments
- [ ] Frontend can generate assignments
- [ ] Frontend can manage marks
- [ ] All CRUD operations work end-to-end

---

## 🐛 Common Errors & Solutions

### 1. Connection Refused
**Error**: `Connection refused`
**Solution**: Check if backend is running on port 8080

### 2. Database Connection Failed
**Error**: `Could not connect to database`
**Solution**: 
- Verify PostgreSQL is running
- Check database name `lab_system`
- Verify username/password in application.properties

### 3. CORS Issues
**Error**: `Access-Control-Allow-Origin` errors
**Solution**: 
- Check CORS configuration in SecurityConfig
- Verify frontend URL is allowed

### 4. 404 Not Found
**Error**: API endpoint returns 404
**Solution**: 
- Check endpoint URL spelling
- Verify controller mappings
- Check if application started successfully

### 5. 400 Bad Request
**Error**: Request body validation errors
**Solution**: 
- Check JSON format
- Verify required fields
- Check data types

---

## 📞 Support

If you encounter issues:
1. Check backend console logs for errors
2. Verify database connection
3. Test with simple curl commands first
4. Check network connectivity between frontend and backend
