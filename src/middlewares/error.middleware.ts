import { Request, Response, NextFunction } from "express";
import { NotfoundError } from "../utils/errors/app.error.js";

export function appErrorHandler(
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const error = new NotfoundError(
    `Path not found: ${req.originalUrl}`
  );

  res.status(error.statusCode).json({
    success: false,
    message: error.message,
    data: {},
    error: error,
  });
}