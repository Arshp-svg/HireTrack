const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`
  });
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || res.statusCode;

  if (!statusCode || statusCode === 200) {
    statusCode = 500;
  }

  if (err.name === "ValidationError" || err.name === "CastError") {
    statusCode = 400;
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    statusCode = 400;
  }

  const message =
    statusCode >= 500
      ? "Internal Server Error"
      : statusCode === 400
        ? "Invalid request"
        : err.message || "Request failed";

  res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = { notFound, errorHandler };
