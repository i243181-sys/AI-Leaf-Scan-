# LeafScan AI

Rice leaf disease detection for farmers. Upload a photo of a rice leaf, a Roboflow model detects the
disease, and the app suggests matching crop-protection products.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Roboflow](https://img.shields.io/badge/Inference-Roboflow-6706CE)

## Features

- **Leaf scan:** safe image upload, disease detection through the Roboflow hosted model, and a
  confidence score for each prediction.
- **Treatment guidance:** each detected disease maps to Bayer Pakistan product recommendations.
- **Disease guide and crop pages** backed by a seeded disease catalogue.
- **Dashboard:** prediction history and summaries.
- **Security:** Helmet, CORS allow-list, rate limiting, Zod request validation and upload size limits.
  Image bytes are kept only temporarily for inference and are never stored in MongoDB.

## Architecture

```text
leaf-scan-ai-frontend/   Next.js 16 + React 19 + Tailwind CSS (scan, dashboard, crops, guide, about)
backend/                 Express API: routes → controllers → services → MongoDB (Mongoose)
                         /api/v1/scans · /diseases · /dashboard · /health
```

The backend sends the uploaded image to Roboflow, stores only the scan metadata and prediction,
and logs audit and AI-usage records.

## Getting started

Requirements: Node.js 20+, MongoDB, and a Roboflow API key and model ID.

```bash
# Backend
cd backend
cp .env.example .env        # set MONGODB_URI, ROBOFLOW_API_KEY, ROBOFLOW_MODEL_ID, ALLOWED_ORIGIN
npm install
npm run dev                 # http://localhost:<PORT>/api/v1/health

# Frontend (second terminal)
cd leaf-scan-ai-frontend
cp .env.example .env.local  # set NEXT_PUBLIC_API_BASE_URL to the backend URL
pnpm install
pnpm dev
```

`start-leafscan.sh` starts both services together on Linux.

## Tests

```bash
cd backend && npm test      # Vitest + Supertest: API, scan flow and security tests
```

More detail on the API and data model is in [backend/README.md](backend/README.md).
