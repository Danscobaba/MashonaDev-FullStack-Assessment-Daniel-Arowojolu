import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';

type RequestSchema = {
  body?: ZodSchema;
  params?: ZodSchema;
  query?: ZodSchema;
};

export const validateRequest = (schema: RequestSchema) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (schema.body) {
      req.body = schema.body.parse(req.body) as Request['body'];
    }

    if (schema.params) {
      req.params = schema.params.parse(req.params) as Request['params'];
    }

    if (schema.query) {
      req.query = schema.query.parse(req.query) as Request['query'];
    }

    return next();
  };
};
