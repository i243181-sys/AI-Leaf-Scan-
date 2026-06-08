export function health(_req, res) {
  return res.status(200).json({
    success: true,
    status: "ok",
    service: "backend",
    version: "1.0.0",
  });
}
