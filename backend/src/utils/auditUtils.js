import { auditLogStore } from "../repositories/usefulDataStore.js";

export async function writeAuditLog(req, action) {
  try {
    await auditLogStore.create({
      userId: req.user?.id,
      action,
      route: req.originalUrl,
      method: req.method,
      ipAddress: req.ip,
    });
  } catch (error) {
    req.logError?.(error);
  }
}
