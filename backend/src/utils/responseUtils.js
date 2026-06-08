export function successResponse(res, { statusCode = 200, message = "Action completed successfully", data = {} } = {}) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

export function errorResponse(res, { statusCode = 500, message = "Internal server error", errors = undefined } = {}) {
  const body = {
    success: false,
    message,
  };

  if (errors) {
    body.errors = errors;
  }

  return res.status(statusCode).json(body);
}
