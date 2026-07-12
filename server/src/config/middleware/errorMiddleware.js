import { Prisma } from "@prisma/client";


export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal server error";
  let errors = err.errors || null; 

  
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    statusCode = 400;

    switch (err.code) {
      case "P2002":
        
        const field = err.meta?.target?.[0] ?? "field";
        message = `A record with this ${field} already exists`;
        break;

      case "P2025":
        
        statusCode = 404;
        message = "Record not found";
        break;

      case "P2003":
        
        message = "Related record not found";
        break;

      case "P2014":
        
        message = "Invalid relationship data";
        break;

      default:
        message = "Database operation failed";
    }
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400;
    message = "Invalid data provided to database";
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    statusCode = 503;
    message = "Database connection unavailable";
  }

  
  
  const isProduction = process.env.NODE_ENV === "production";

  const response = {
    success: false,
    message: isProduction && statusCode === 500 ? "Internal server error" : message,
    ...(errors && { errors }),
    ...(
      !isProduction && {
        stack: err.stack,
        code: err.code,
      }
    ),
  };

  
  if (statusCode >= 500) {
    console.error(`[${new Date().toISOString()}] SERVER ERROR:`, {
      method: req.method,
      url: req.originalUrl,
      userId: req.user?.id ?? "unauthenticated",
      error: err.message,
      stack: err.stack,
    });
  }

  res.status(statusCode).json(response);
};