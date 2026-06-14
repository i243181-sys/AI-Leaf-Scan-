# LeafScan AI Backend

Express API for the LeafScan AI rice leaf disease detection app.

The backend handles safe rice leaf image upload, Roboflow inference, Bayer Pakistan product guidance, disease guide data, prediction history, dashboard summaries, audit logs, and AI usage logs.

## Backend Stack

- Node.js and Express.js
- MongoDB with Mongoose
- Zod validation
- Helmet, CORS, and express-rate-limit
- Multer for safe temporary upload handling
- Vitest and Supertest tests

## What MongoDB Stores

MongoDB stores only useful app data:

- Public app user record
- Rice disease guide records
- Uploaded scan metadata only, not image bytes
- Prediction history
- AI usage logs
- Audit logs

Uploaded image files are stored temporarily in `uploads/` so the backend can send them to Roboflow. The image binary is not stored in MongoDB.

Dataset files are not persisted for this rice detection app.

## Environment Variables

Create `backend/.env` and fill these values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/leafscan_ai
MONGODB_DB_NAME=leafscan_ai
ALLOWED_ORIGIN=http://localhost:3000
UPLOAD_DIR=uploads
MAX_IMAGE_SIZE_MB=5
MAX_DOCUMENT_SIZE_MB=25
ROBOFLOW_API_KEY=
ROBOFLOW_API_URL=https://serverless.roboflow.com
ROBOFLOW_MODEL_ID=rice-leaf-disease-detection-oadkt/1
ROBOFLOW_CONFIDENCE=40
ROBOFLOW_OVERLAP=30
```

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

For quick local development without a MongoDB server, use:

```env
MONGODB_URI=memory://leafscan-dev
```

Memory mode is temporary and resets whenever the backend restarts. In development, if the default local MongoDB URI is unavailable, the backend will automatically use this memory store so the app can still run.

Do not commit `.env`.

## Install And Run

```bash
cd backend
npm install
npm run db:setup
npm run db:seed
npm run dev
```

The API defaults to:

```txt
http://localhost:5000/api/v1
```

## API Endpoints

### Health

```txt
GET /api/v1/health
```

### Disease Information

```txt
GET /api/v1/diseases
GET /api/v1/diseases/:id
```

### Scan Images And History

Upload accepts one multipart field named `image` and only allows `.jpg`, `.jpeg`, `.png`, and `.webp`.

```txt
POST   /api/v1/scans/upload
GET    /api/v1/scans
GET    /api/v1/scans/history
GET    /api/v1/scans/:id
DELETE /api/v1/scans/:id
GET    /api/v1/dashboard/me
```

### AI Prediction

```txt
GET  /api/v1/model/status
POST /api/v1/predict
```

With `ROBOFLOW_API_KEY` configured, the backend calls Roboflow server-side:

```txt
POST https://serverless.roboflow.com/rice-leaf-disease-detection-oadkt/1
```

The frontend never receives the Roboflow API key.

## Frontend Connection

The frontend should use:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
```

Do not put backend secrets or AI keys in frontend environment variables.

## Testing

```bash
cd backend
npm test
```

Tests use a lightweight memory database mode (`MONGODB_URI=memory://leafscan-test`) so they do not require a local MongoDB server.

## Deployment Checklist

- Set `NODE_ENV=production`
- Set `MONGODB_URI` to MongoDB Atlas or another managed MongoDB service
- Set exact `ALLOWED_ORIGIN` values
- Add the Roboflow key only to backend environment variables
- Run `npm run db:setup`
- Run `npm run db:seed`
- Run `npm test`
- Keep uploads outside a public web root
- Treat local upload files as temporary
