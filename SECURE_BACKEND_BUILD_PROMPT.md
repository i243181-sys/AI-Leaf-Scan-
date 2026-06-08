# SECURE BACKEND BUILD PROMPT FOR AI-BASED PROJECT

You are an expert backend engineer, security engineer, and software architect.

I already have:
1. A frontend for an AI-based project.
2. A dataset.
3. A security rules file in the project, for example:
   - `SECURITY_RULES.md`
   - `CLAUDE.md`
   - `.cursorrules`
   - `AGENTS.md`

Your task is to build the **BACKEND ONLY**.

Do **NOT** build the AI training section yet.  
Do **NOT** train the model yet.  
Do **NOT** create fake model training code.  
Do **NOT** tightly connect the backend to the frontend UI.  

The AI training phase will be done later.

Your goal is to create a secure, real-life-ready backend foundation that can later connect with the AI model.

---

# 1. FIRST READ THE PROJECT

Before writing any code, inspect the existing project.

Read:
- frontend folder structure
- dataset files
- package files
- existing API calls if any
- existing login/signup pages if any
- existing dashboard or prediction pages if any
- existing security rules file

After inspection, explain briefly:

1. Which frontend framework is being used.
2. What dataset format is being used.
3. What backend stack you will use.
4. What API endpoints are needed.
5. What security features will be implemented.
6. What will **NOT** be implemented yet.

Do not start coding until this inspection is complete.

---

# 2. MAIN OBJECTIVE

Build a secure backend for the AI-based project.

The backend must support:

- signup
- login
- logout
- refresh token
- current user route
- protected routes
- role-based access control
- secure dataset upload or dataset metadata handling
- AI model status route
- AI prediction placeholder route
- clean API structure
- secure error handling
- rate limiting
- validation
- CORS
- security headers
- database integration
- README documentation

Important:

The AI model training section must **NOT** be added yet.

---

# 3. BACKEND MUST BE INDEPENDENT FROM FRONTEND

The backend and frontend must be loosely coupled.

Rules:

- Backend should expose REST APIs.
- Frontend should call backend through API endpoints only.
- Backend must not depend on frontend component names.
- Backend must not contain frontend UI logic.
- Frontend can be changed later without changing backend logic.
- Use versioned routes like:

```txt
/api/v1/...
```

Use consistent JSON response format.

Success response:

```json
{
  "success": true,
  "message": "Action completed successfully",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

# 4. RECOMMENDED BACKEND STACK

Choose the stack based on the current project.

If frontend is React, Vite, or normal JavaScript, prefer:

- Node.js
- Express.js
- Prisma ORM
- SQLite for development or PostgreSQL for production
- Zod or Joi for validation
- bcrypt for password hashing
- JWT access token
- httpOnly cookie refresh token
- Helmet for security headers
- express-rate-limit for rate limiting
- CORS with strict allowed origin

If project is Python-based, use:

- FastAPI
- SQLAlchemy
- Pydantic
- bcrypt or argon2
- JWT
- slowapi for rate limiting

Do not use unsafe raw SQL.  
Do not use string concatenation for database queries.

---

# 5. REQUIRED BACKEND FOLDER STRUCTURE

Create a clean backend structure like this:

```txt
backend/
│
├── src/
│   ├── config/
│   │   ├── env.js
│   │   ├── database.js
│   │   └── cors.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── datasetController.js
│   │   └── aiController.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── datasetRoutes.js
│   │   ├── aiRoutes.js
│   │   └── healthRoutes.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── userService.js
│   │   ├── datasetService.js
│   │   └── aiService.js
│   │
│   ├── models/
│   │   └── README.md
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   ├── errorHandler.js
│   │   ├── rateLimitMiddleware.js
│   │   ├── validateRequest.js
│   │   ├── uploadMiddleware.js
│   │   └── requestLogger.js
│   │
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── userValidator.js
│   │   ├── datasetValidator.js
│   │   └── aiValidator.js
│   │
│   ├── utils/
│   │   ├── tokenUtils.js
│   │   ├── passwordUtils.js
│   │   ├── responseUtils.js
│   │   └── auditUtils.js
│   │
│   ├── database/
│   │   ├── migrations/
│   │   └── seed/
│   │
│   ├── ai/
│   │   ├── modelStatus.js
│   │   ├── predictionPlaceholder.js
│   │   └── trainingPlaceholder.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── auth.test.js
│   ├── user.test.js
│   ├── security.test.js
│   └── ai.test.js
│
├── uploads/
│   └── .gitkeep
│
├── prisma/
│   └── schema.prisma
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

Controllers must stay thin.  
Business logic must go in services.  
Database logic must go in ORM/repository layer.  
Middleware must be reusable.

---

# 6. SECURITY RULES TO FOLLOW STRICTLY

Read the project security file and follow it.

Apply these rules without exception.

---

## 6.1 Secrets and Environment Variables

Never hardcode:

- database URLs
- JWT secrets
- API keys
- AI keys
- private tokens
- admin passwords
- cloud credentials

Use `.env`.

Create `.env.example`.

Example:

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

ALLOWED_ORIGIN=http://localhost:5173

BCRYPT_SALT_ROUNDS=12

UPLOAD_DIR=uploads
MAX_IMAGE_SIZE_MB=5
MAX_DOCUMENT_SIZE_MB=25
```

Also update `.gitignore`:

```gitignore
.env
.env.local
.env.*.local
node_modules
uploads/*
!uploads/.gitkeep
logs
dist
build
```

Rules:

- `.env` must not be committed.
- `.env.example` must contain variable names only.
- Secrets must never be sent to frontend.
- Backend must read secrets only through environment variables.

---

## 6.2 Rate Limiting

Apply rate limiting.

Required limits:

Auth routes:

```txt
5 requests per 15 minutes per IP
```

General API:

```txt
60 requests per minute per IP
```

AI prediction routes:

```txt
10 requests per minute per authenticated user
```

Upload routes:

```txt
5 requests per minute per IP
```

When limit is exceeded:

- return HTTP 429
- return clear JSON message
- include Retry-After header if supported

Example response:

```json
{
  "success": false,
  "message": "Too many requests. Please try again later."
}
```

Do not silently ignore rate limit errors.

---

## 6.3 Input Validation and Sanitization

Validate everything on the server.

Validate:

- request body
- query params
- route params
- file uploads
- login data
- signup data
- prediction input
- dataset metadata

Use:

- Zod/Joi for Node.js
- Pydantic for Python

Check:

- required fields
- data type
- min/max length
- email format
- password strength
- enum values
- file extension
- MIME type
- file size

Client-side validation is not enough.  
Never trust the frontend.

Invalid input must return HTTP 400.

Example:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

---

## 6.4 Authentication and Authorization

Build a real login/signup system.

Required auth routes:

```txt
POST /api/v1/auth/signup
POST /api/v1/auth/login
POST /api/v1/auth/logout
POST /api/v1/auth/refresh
GET  /api/v1/auth/me
```

Signup body:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "StrongPass123!"
}
```

Login body:

```json
{
  "email": "test@example.com",
  "password": "StrongPass123!"
}
```

Password rules:

- minimum 8 characters
- at least one uppercase letter
- at least one lowercase letter
- at least one number
- at least one special character

Password storage:

- never store plain password
- use bcrypt with minimum cost 12
- or use argon2

JWT rules:

- access token expiry: 15 to 60 minutes
- refresh token stored in httpOnly cookie
- refresh token must not be stored in localStorage
- JWT secrets must come from `.env`
- JWT secret must be strong and at least 32 characters
- protected routes must verify access token

Authorization rules:

- check authentication
- check role
- check resource ownership
- admin routes require admin role
- users must not access other users’ data

Example ownership rule:

```js
if (resource.userId !== currentUser.id) {
  return res.status(403).json({
    success: false,
    message: "Forbidden"
  });
}
```

---

## 6.5 Database Security

Use ORM or parameterized queries.

Allowed:

```js
const user = await prisma.user.findUnique({
  where: { email }
});
```

Not allowed:

```js
const user = await db.query(`SELECT * FROM users WHERE email = '${email}'`);
```

Rules:

- no raw SQL string interpolation
- validate before database writes
- never return raw database errors to client
- log database errors internally
- use indexes for common fields
- apply least privilege for database user
- use migrations

---

## 6.6 CORS Security

Do not use wildcard CORS in production.

Bad:

```js
app.use(cors());
```

Good:

```js
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN,
  credentials: true,
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
```

Rules:

- allow only known frontend origin
- use credentials only when cookies are required
- restrict methods
- restrict headers
- do not use `"*"` in production

---

## 6.7 HTTP Security Headers

Use Helmet or equivalent.

Enable:

- Content-Security-Policy where possible
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Strict-Transport-Security in production
- Referrer-Policy
- remove X-Powered-By header

Example:

```js
app.disable("x-powered-by");
app.use(helmet());
```

---

## 6.8 File Upload Security

If dataset upload is required, make it secure.

Rules:

- validate MIME type
- validate extension
- validate file size
- rename uploaded files to UUID
- never use original filename directly as stored filename
- store files outside public web root
- never execute uploaded files
- allow only safe formats

Allowed examples:

```txt
.csv
.xlsx
.json
```

Default limits:

```txt
Images: 5MB
Documents/Datasets: 25MB
```

Store metadata in database:

- originalFilename
- storedFilename
- mimeType
- size
- path
- userId
- uploadedAt

Do not train model from uploaded dataset yet.

---

## 6.9 Error Handling and Logging

Create a global error handler.

Rules:

- never return stack traces to client
- never expose internal paths
- never expose database schema errors
- never expose secrets
- use generic production errors
- use correct HTTP status codes

Status codes:

```txt
400 = validation error
401 = not authenticated
403 = forbidden
404 = not found
409 = conflict / duplicate data
429 = too many requests
500 = server error
501 = not implemented
```

Log internally:

- timestamp
- route
- method
- userId if available
- IP address
- sanitized error message
- request ID

Do not log:

- passwords
- access tokens
- refresh tokens
- API keys
- secrets

---

## 6.10 Dependency Security

Use maintained packages only.

Rules:

- do not install random packages
- avoid unmaintained packages
- pin versions
- keep lock file
- run audit

For Node.js:

```bash
npm audit
```

Fix high and critical vulnerabilities where possible.

---

## 6.11 XSS Prevention

Backend must return JSON, not unsafe HTML.

Rules:

- do not use `eval`
- do not use `new Function`
- do not return unsanitized user HTML
- do not render dynamic HTML from user input
- sanitize text if needed
- never trust AI-generated HTML

---

# 7. AI-SPECIFIC RULES

This project is AI-based, but training is **NOT** part of this phase.

Create AI-ready structure only.

Create files such as:

```txt
src/ai/modelStatus.js
src/ai/predictionPlaceholder.js
src/ai/trainingPlaceholder.js
```

Rules:

- do not train model yet
- do not implement real ML pipeline yet
- do not call AI API directly from frontend
- future AI API keys must stay server-side
- prediction endpoint must be protected
- prediction endpoint must be rate limited
- prediction input must be validated
- prediction output must be sanitized before frontend rendering
- log AI usage per user in future-ready table
- add token/request budget structure for future AI cost control

Prediction route for now:

```txt
POST /api/v1/predict
```

Current behavior:

- require login
- validate input
- rate limit request
- return HTTP 501

Response:

```json
{
  "success": false,
  "message": "AI model training has not been completed yet. Prediction service will be enabled in the next phase."
}
```

Model status route:

```txt
GET /api/v1/model/status
```

Response:

```json
{
  "success": true,
  "data": {
    "trained": false,
    "status": "not_trained",
    "message": "Model training will be implemented in the next phase."
  }
}
```

---

# 8. REQUIRED DATABASE MODELS

Create these database models.

## User

Fields:

```txt
id
name
email
passwordHash
role
createdAt
updatedAt
lastLoginAt
failedLoginAttempts
lockedUntil
```

Roles:

```txt
user
admin
```

## RefreshToken / Session

Fields:

```txt
id
userId
tokenHash
expiresAt
revokedAt
createdAt
```

Important:

- Store refresh token hash, not plain token.
- Revoke refresh token on logout.

## DatasetMetadata

Only if dataset upload/management is needed now.

Fields:

```txt
id
userId
originalFilename
storedFilename
mimeType
size
path
uploadedAt
```

## AuditLog

Fields:

```txt
id
userId
action
route
method
ipAddress
createdAt
```

## AiUsageLog

Future-ready table.

Fields:

```txt
id
userId
endpoint
requestCount
tokenCount
createdAt
```

---

# 9. REQUIRED API ENDPOINTS

Create these endpoints.

## Health

```txt
GET /api/v1/health
```

Response:

```json
{
  "success": true,
  "status": "ok",
  "service": "backend",
  "version": "1.0.0"
}
```

---

## Auth

```txt
POST /api/v1/auth/signup
POST /api/v1/auth/login
POST /api/v1/auth/logout
POST /api/v1/auth/refresh
GET  /api/v1/auth/me
```

Optional:

```txt
POST /api/v1/auth/forgot-password
POST /api/v1/auth/reset-password
```

---

## User

```txt
GET   /api/v1/users/me
PATCH /api/v1/users/me
```

---

## Admin

Admin only:

```txt
GET   /api/v1/admin/users
GET   /api/v1/admin/users/:id
PATCH /api/v1/admin/users/:id/role
```

---

## Dataset

Only if dataset handling is required now:

```txt
POST   /api/v1/datasets/upload
GET    /api/v1/datasets
GET    /api/v1/datasets/:id
DELETE /api/v1/datasets/:id
```

Do not train the AI model from dataset yet.

---

## AI Placeholder

```txt
POST /api/v1/predict
GET  /api/v1/model/status
```

Prediction route must return 501 for now.

---

# 10. REQUIRED MIDDLEWARE

Create reusable middleware:

```txt
authMiddleware
roleMiddleware
validationMiddleware
errorHandler
rateLimitMiddleware
uploadMiddleware
requestLogger
corsMiddleware
securityHeaders
```

Each middleware must be placed in its correct file.

Do not write all middleware in one file unless small helper functions are clearly separated.

---

# 11. FRONTEND INTEGRATION RULES

Do not rewrite the frontend completely.

Instead:

1. Create backend API.
2. Create API documentation.
3. Explain how frontend should call backend.
4. If needed, create a small frontend API helper file.

Example frontend API helper:

```js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";

export async function loginUser(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    credentials: "include",
    body: JSON.stringify({ email, password })
  });

  return response.json();
}
```

Frontend `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Rules:

- frontend only stores access token if absolutely needed
- refresh token must be httpOnly cookie
- frontend must not contain backend secrets
- frontend must not contain AI API keys

---

# 12. TESTING REQUIREMENTS

Add tests or at least a testable structure.

Minimum tests:

```txt
1. Signup with valid data returns success.
2. Signup with duplicate email returns 409.
3. Signup with weak password returns 400.
4. Login with correct password returns success.
5. Login with wrong password returns 401.
6. Protected route without token returns 401.
7. Protected route with valid token returns success.
8. Normal user cannot access admin route.
9. Invalid input returns 400.
10. Prediction route returns 501 before training.
11. CORS does not allow unknown origins in production.
12. Rate limit middleware exists and is applied.
```

---

# 13. README REQUIREMENTS

Create `backend/README.md`.

It must include:

```txt
1. Project overview
2. Backend architecture
3. Folder structure
4. Installation steps
5. Environment variables
6. Database setup
7. How to run development server
8. API endpoints
9. Authentication flow
10. Dataset handling
11. AI status: training not implemented yet
12. Security features implemented
13. How frontend connects to backend
14. Testing instructions
15. Deployment checklist
```

---

# 14. STEP-BY-STEP IMPLEMENTATION ORDER

Follow this exact order.

## Step 1: Inspect

Inspect frontend, dataset, and security rules.

## Step 2: Plan

Create a short backend plan.

## Step 3: Setup

Create backend folder and install required dependencies.

## Step 4: Environment

Create `.env.example`.  
Update `.gitignore`.  
Add environment config loader.

## Step 5: Database

Create database schema and migrations.

## Step 6: Core App

Create server, app config, routes, and health endpoint.

## Step 7: Security Middleware

Add:

- Helmet
- CORS
- rate limiting
- validation middleware
- error handler
- request logger

## Step 8: Auth

Implement:

- signup
- login
- logout
- refresh
- me
- password hashing
- access token
- refresh token cookie
- account lockout if possible

## Step 9: User and Admin Routes

Implement user profile and admin user management.

## Step 10: Dataset Routes

Implement secure upload/metadata routes only if needed.  
Do not train model.

## Step 11: AI Placeholder

Implement model status route and prediction placeholder route.  
Prediction must return 501 until training phase.

## Step 12: Frontend Connection Guide

Document how frontend should call backend.

## Step 13: Tests

Add basic tests.

## Step 14: Final Security Audit

Check everything before final answer.

---

# 15. FINAL SECURITY AUDIT CHECKLIST

Before finishing, verify:

```txt
[ ] No secrets hardcoded
[ ] .env ignored by git
[ ] .env.example created
[ ] JWT secrets loaded from env
[ ] Passwords hashed with bcrypt/argon2
[ ] Refresh token stored in httpOnly cookie
[ ] Refresh token stored hashed in database
[ ] CORS restricted
[ ] Helmet/security headers enabled
[ ] Rate limiting applied
[ ] Server-side validation applied
[ ] ORM or parameterized queries used
[ ] No raw SQL string interpolation
[ ] No stack traces sent to client
[ ] File uploads validated and renamed
[ ] Dataset upload does not trigger training
[ ] AI training not implemented yet
[ ] Prediction route protected and returns 501
[ ] README completed
[ ] Tests added
```

---

# 16. STRICTLY FORBIDDEN

Do **NOT** do these:

```txt
Do not train the AI model now.
Do not create fake training code.
Do not expose API keys in frontend.
Do not hardcode secrets.
Do not store plain passwords.
Do not store refresh tokens in localStorage.
Do not use wildcard CORS in production.
Do not use raw SQL string concatenation.
Do not trust frontend validation.
Do not return stack traces to client.
Do not place all backend code in one file.
Do not tightly couple backend with frontend components.
Do not skip README.
Do not skip .env.example.
Do not skip rate limiting.
Do not skip validation.
Do not skip auth middleware.
Do not skip role checks.
```

---

# 17. REQUIRED FINAL RESPONSE AFTER CODING

When you finish coding, provide:

```txt
1. What backend stack was used
2. What files were created
3. Folder structure
4. Security features implemented
5. API endpoints created
6. How to run backend
7. How to connect frontend with backend
8. What is intentionally not implemented yet
9. Next phase plan for AI training
10. Any commands I need to run
```

Do not just say "done".  
Explain clearly what was created.

---

# 18. IMPORTANT FINAL NOTE

This phase is only:

```txt
Secure backend foundation
Authentication system
Database structure
Dataset-safe handling
AI-ready placeholder routes
Frontend-backend API contract
```

This phase is **NOT**:

```txt
AI model training
AI prediction logic
ML pipeline
Model evaluation
Deployment of trained model
```

Training will be implemented later in the next phase.
