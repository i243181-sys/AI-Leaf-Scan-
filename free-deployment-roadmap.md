# LeafScan AI Free Deployment Roadmap

Last updated: 2026-06-08

This roadmap is for deploying the current LeafScan AI app so other people can open it in a browser, upload a rice leaf image, get a Roboflow prediction, see Bayer Pakistan product guidance, and download a PDF report.

The goal is to keep everything free while you learn and test. When the app becomes serious or gets real traffic, move to the paid upgrade path at the end.

## 1. Current App Shape

Your app is split into two projects:

| Part | Folder | Purpose |
| --- | --- | --- |
| Frontend | `leaf-scan-ai-frontend` | Next.js UI used by farmers/users |
| Backend | `backend` | Express API, upload handling, MongoDB useful-data storage, Roboflow calls |
| AI provider | Roboflow | Hosted rice leaf disease model |
| Current database | MongoDB | Stores useful records only: disease guide, scan metadata, prediction history, AI usage, audit logs |
| Current uploads | Local disk | Uploaded images are saved temporarily in `backend/uploads` and are not stored in MongoDB |

Important: the Roboflow API key must stay only on the backend. Never add it to frontend environment variables.

## 2. Recommended Free Deployment Plan

Use this setup first:

| Service | Free Choice | Why |
| --- | --- | --- |
| Code hosting | GitHub Free | Easy Git deploys and version control |
| Frontend hosting | Vercel Hobby | Best fit for Next.js learning projects |
| Backend hosting | Render Free Web Service | Can run the Express API for free testing |
| Database | MongoDB Atlas Free | Persistent free MongoDB database for useful app data |
| AI inference | Roboflow Public/Free plan | Already integrated through your backend |
| Domain | Free platform URL | Use `.vercel.app` and `.onrender.com` first |

You will get two public URLs:

```txt
Frontend: https://your-app-name.vercel.app
Backend:  https://your-backend-name.onrender.com/api/v1
```

People will use the frontend URL. The frontend will call the backend URL.

### Free alternatives

If you do not want to use Vercel, use Netlify Free for the frontend instead.

Frontend alternatives:

| Platform | Good for this app? | Notes |
| --- | --- | --- |
| Vercel Hobby | Yes | Recommended for this Next.js frontend |
| Netlify Free | Yes | Also supports Next.js and deploys from GitHub |
| GitHub Pages | Not recommended | Better for static pages/docs, not this full Next.js + API setup |

Backend alternatives:

| Platform | Good for this app? | Notes |
| --- | --- | --- |
| Render Free Web Service | Yes | Recommended free backend demo path |
| MongoDB Atlas Free | Yes | Recommended free database for the current backend |
| Supabase Free | Not needed now | Useful for other stacks, but this backend now uses MongoDB |

## 3. Free-Tier Reality Check

Free is good for learning, demos, and testing. It is not the same as production.

### Vercel Hobby

Good for the frontend. Vercel says the Hobby plan is free for personal projects and small-scale apps. It is restricted to non-commercial/personal use.

What this means for you:

- Good for student learning and portfolio testing.
- Good for showing the project to classmates, teachers, and friends.
- Not the right plan if you start charging people or using it as a business.

### Render Free Backend

Good for testing the backend, but there are two big limitations:

- The backend can sleep after about 15 minutes without traffic.
- Local filesystem changes can be lost after redeploy, restart, or spin-down.

Because your current backend stores uploaded image files on local disk, uploaded files may disappear on the free backend after redeploy, restart, or spin-down. MongoDB keeps the useful records, but the uploaded image binary itself is temporary and not stored in the database.

### Roboflow Free/Public

Good for testing hosted inference. Roboflow's Public plan is free and includes monthly free credits, but public/free plans have usage limits. If credits run out, inference may stop until credits reset or you upgrade.

Keep image uploads small. Roboflow's Serverless Hosted API supports uploads up to 20MB, but your backend currently limits scan images to 5MB, which is better for free testing.

## 4. Phase 0: Pre-Deployment Cleanup

Do this before uploading to GitHub.

### Check secrets

Make sure these files are not committed:

```txt
backend/.env
leaf-scan-ai-frontend/.env.local
```

Your `.gitignore` already includes `.env`, `.env.local`, `node_modules`, and backend upload files. Good.

### Keep a backend environment variable list

Do not paste real keys into GitHub. Add them only inside Render's environment variable dashboard.

Backend variables:

```txt
NODE_ENV=production
MONGODB_URI=mongodb+srv://your_user:your_password@your_cluster.mongodb.net/leafscan_ai
MONGODB_DB_NAME=leafscan_ai
ALLOWED_ORIGIN=https://your-frontend-name.vercel.app
UPLOAD_DIR=uploads
MAX_IMAGE_SIZE_MB=5
MAX_DOCUMENT_SIZE_MB=25
ROBOFLOW_API_KEY=your_real_key_here
ROBOFLOW_API_URL=https://serverless.roboflow.com
ROBOFLOW_MODEL_ID=rice-leaf-disease-detection-oadkt/1
ROBOFLOW_CONFIDENCE=40
ROBOFLOW_OVERLAP=30
```

Frontend variable:

```txt
NEXT_PUBLIC_API_BASE_URL=https://your-backend-name.onrender.com/api/v1
```

## 5. Phase 1: Push Code to GitHub

1. Create a GitHub account if needed.
2. Create a new repository, for example:

```txt
leafscan-ai-rice-disease
```

3. Push this full project folder to GitHub.
4. Confirm GitHub does not show `backend/.env`.

Suggested safety check before pushing:

```bash
git status
```

If `.env` appears in staged or committed files, stop and remove it from Git tracking before pushing.

## 6. Phase 2: Deploy Backend on Render Free

1. Open Render.
2. Create a new Web Service.
3. Connect the GitHub repository.
4. Use these settings:

```txt
Root Directory: backend
Runtime: Node
Build Command: npm install && npm run db:setup && npm run db:seed
Start Command: npm start
Instance Type: Free
```

5. Add backend environment variables in Render.
6. Deploy.

After deploy, test:

```txt
https://your-backend-name.onrender.com/api/v1/health
```

Expected result:

```txt
success: true
```

If the backend is sleeping, the first request may take around a minute.

## 7. Phase 3: Deploy Frontend on Vercel Hobby

1. Open Vercel.
2. Import the same GitHub repository.
3. Set the project root:

```txt
Root Directory: leaf-scan-ai-frontend
```

4. Use default Next.js build settings:

```txt
Build Command: npm run build
Output Directory: leave default
Install Command: npm install
```

5. Add this frontend environment variable:

```txt
NEXT_PUBLIC_API_BASE_URL=https://your-backend-name.onrender.com/api/v1
```

6. Deploy.

Your public app URL will look like:

```txt
https://your-app-name.vercel.app
```

## 8. Phase 4: Connect Frontend and Backend

After Vercel gives you the frontend URL, go back to Render and update:

```txt
ALLOWED_ORIGIN=https://your-app-name.vercel.app
```

Redeploy or restart the backend.

Why this matters:

- The backend has CORS protection.
- Only the frontend URL should be allowed to call your API in production.
- If `ALLOWED_ORIGIN` is wrong, uploads and predictions may fail in the browser.

## 9. Phase 5: Public Test Checklist

Open the frontend URL and test:

- Home page loads.
- Scan page loads.
- Upload a rice leaf image under 5MB.
- Backend accepts the upload.
- Roboflow returns a diagnosis.
- Bayer product guidance appears when relevant.
- Download Report button downloads a PDF.
- Dashboard/history pages load.
- Refresh after 15 minutes of idle time to see Render cold-start behavior.

Also test direct backend routes:

```txt
GET https://your-backend-name.onrender.com/api/v1/health
GET https://your-backend-name.onrender.com/api/v1/model/status
GET https://your-backend-name.onrender.com/api/v1/diseases
```

## 10. Phase 6: Known Free Demo Limitations

For your current app, the biggest limitation is storage.

Current free demo behavior:

- Prediction can work.
- PDF report can work.
- Public users can access the app.
- The backend may sleep when idle.
- Uploaded files may be lost.
- MongoDB prediction history should persist when `MONGODB_URI` points to MongoDB Atlas.
- Uploaded image files are still temporary unless you add object storage later.
- There is no login, so this is a shared public demo experience.

This is okay for learning and testing. It is not okay for real production farming users yet.

## 11. Phase 7: Better Free Version with Persistent Data

When you want the free demo to behave more like a real app, do this next.

### Option A: MongoDB Atlas Free for persistent useful data

Use MongoDB Atlas Free for:

- Disease guide records
- Scan metadata
- Prediction history
- AI usage logs
- Audit logs

This is already integrated in the backend. You only need to:

1. Create a free MongoDB Atlas cluster.
2. Create a database user.
3. Allow Render's backend to connect. For learning, you can allow access from anywhere, then tighten it later.
4. Copy the Atlas connection string into Render as `MONGODB_URI`.
5. Run or redeploy with `npm run db:setup && npm run db:seed`.

Benefits:

- History can persist.
- Better demo for real users.
- No image bytes are stored in MongoDB.

Still free-tier caveats:

- Atlas free cluster limits apply.
- Uploaded image files are still temporary unless you add object storage later.
- You should not use it for heavy production traffic without upgrading.

### Option B: Add free object storage later

If you want uploaded images to persist, add a storage service later.

Free/learning options to research:

- Cloudinary free plan for image storage
- Supabase Storage free plan
- Firebase Storage free quota where available
- S3-compatible storage when you are ready to pay

This requires code changes:

1. Upload the file to object storage after Multer receives it.
2. Store only the storage URL/key in MongoDB.
3. Delete the local temporary file.
4. Send the stored image file or URL to Roboflow.

For now, this app intentionally stores only useful metadata and prediction data in MongoDB.

### Option C: Keep local upload files only for demos

This is simpler and fine while learning:

- Keep the current upload flow as-is.
- Warn users this is a demo.
- Do not promise permanent uploaded image storage.
- Keep MongoDB for prediction history and useful data.

## 12. Phase 8: Security Checklist Before Sharing Publicly

Before sending the app link to people:

- Make sure `ROBOFLOW_API_KEY` is only in Render env variables.
- Make sure `NEXT_PUBLIC_API_BASE_URL` is the only frontend API variable.
- Set `ALLOWED_ORIGIN` to the exact Vercel URL.
- Keep upload limit at 5MB.
- Keep rate limiting enabled on the backend.
- Do not allow random file types; current app accepts JPG/JPEG/PNG.
- Do not call product suggestions a guaranteed treatment.
- Keep the agronomist/product label safety note visible.
- Add a small "demo/learning project" note if you share it widely.

## 13. Phase 9: When You Are Ready to Pay Later

Upgrade in this order:

1. Backend hosting

   Move Render backend from Free to a paid instance so it does not sleep.

2. Database/storage

   Upgrade MongoDB Atlas or use another managed MongoDB provider when free limits are no longer enough.

3. Roboflow

   Upgrade Roboflow when inference credits or private model needs grow.

4. Domain

   Buy a custom domain after the free Vercel URL works well.

5. Auth and roles

   Add login for farmers, admin, and agronomist users.

6. Production monitoring

   Add error tracking, uptime monitoring, analytics, and backups.

## 14. Suggested Learning Timeline

### Day 1

- Push code to GitHub.
- Confirm `.env` is not committed.
- Create a MongoDB Atlas Free cluster.
- Deploy backend on Render.
- Add `MONGODB_URI` and Roboflow env variables in Render.
- Test `/health`.

### Day 2

- Deploy frontend on Vercel.
- Set `NEXT_PUBLIC_API_BASE_URL`.
- Update backend `ALLOWED_ORIGIN`.
- Test scan flow.

### Day 3

- Test PDF report download.
- Test multiple images.
- Test low confidence/no disease cases.
- Write down any Roboflow errors.

### Week 1

- Share the Vercel link with a small test group.
- Collect feedback on UI, disease result clarity, and product guidance.
- Track common failures.

### Week 2

- Decide whether uploaded images need to persist.
- If yes, plan object storage.
- If no, keep local uploads as temporary demo files.

## 15. Final Recommended Free Path

Start here:

```txt
GitHub repo
  -> MongoDB Atlas Free useful-data database
  -> Render Free backend
  -> Vercel Hobby frontend
  -> Roboflow hosted model
```

Then improve here:

```txt
Free object storage
  -> persistent uploaded image files
  -> MongoDB stores only file URLs/keys
```

Then paid future:

```txt
Paid backend
  -> paid database/storage
  -> paid Roboflow credits
  -> custom domain
  -> authentication
```

## 16. Official References Checked

- Vercel Hobby plan: https://vercel.com/docs/plans/hobby
- Render free services: https://render.com/docs/free
- Netlify pricing/free plan alternative: https://www.netlify.com/pricing/
- Supabase pricing/free plan: https://supabase.com/pricing
- MongoDB Atlas free cluster limits: https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/
- Roboflow pricing/free public plan: https://roboflow.com/pricing
- Roboflow Serverless Hosted API: https://docs.roboflow.com/deploy/serverless-hosted-api-v2
- GitHub Pages availability: https://docs.github.com/en/pages/getting-started-with-github-pages
