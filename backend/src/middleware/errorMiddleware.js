export function notFound(req, res) {
  res.status(404).json({ error: "Not Found" });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.statusCode || 500).json({
    error: err.message || "Server error"
  });
}