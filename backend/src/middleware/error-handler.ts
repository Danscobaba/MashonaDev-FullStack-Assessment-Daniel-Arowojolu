import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ZodError } from 'zod';

import { env } from '../config/env';
import { AppError } from '../utils/app-error';

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof ZodError) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: 'Validation failed',
      success: false,
      errors: error.flatten(),
    });
  }

  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      message: 'Authentication failed',
      success: false,
    });
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
      success: false,
      ...(error.details ? { details: error.details } : {}),
    });
  }

  if (env.NODE_ENV !== 'production') {
    console.error(error);
  }

  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    message: 'Something went wrong',
    success: false,
  });
};
