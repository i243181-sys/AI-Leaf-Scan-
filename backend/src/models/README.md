# Backend Models

MongoDB models are defined in `mongoModels.js` with Mongoose.

The database stores useful app records only:

- Users
- Disease guide records
- Scan image metadata
- Prediction history
- AI usage logs
- Audit logs

Uploaded image bytes and dataset files are not stored in MongoDB.

