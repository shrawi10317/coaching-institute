// Runs when no route matched the URL
export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not found: ${req.originalUrl}`));
};

// Runs whenever an error is passed along with next(error)
export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || "Server error";

  // Mongoose validation error (for example a bad phone number)
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  // Invalid MongoDB id in the URL
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid id";
  }

  // Duplicate value on a unique field
  if (err.code === 11000) {
    statusCode = 400;
    message = "That value already exists";
  }

    // Multer errors (file too large, etc.)
  if (err.name === "MulterError") {
    statusCode = 400;
    message =
      err.code === "LIMIT_FILE_SIZE" ? "Image must be 2 MB or smaller" : err.message;
  }

  // Our own file-type error from the upload filter
  if (err.message === "Only JPG, PNG or WEBP images are allowed") {
    statusCode = 400;
  }
  
  res.status(statusCode).json({
    success: false,
    message,
    // The stack trace is shown only while developing
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};