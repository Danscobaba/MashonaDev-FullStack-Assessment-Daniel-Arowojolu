import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { StatusCodes } from 'http-status-codes';

import { env } from '../config/env';
import { getUserById, toSafeUser } from '../modules/auth/auth.service';
import { AppError } from '../utils/app-error';
import { asyncHandler } from '../utils/async-handler';

type TokenPayload = jwt.JwtPayload & {
  email: string;
  sub: string;
};

export const authenticate = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader?.startsWith('Bearer ')) {
      throw new AppError('Authorization token is required', StatusCodes.UNAUTHORIZED);
    }

    const token = authorizationHeader.replace('Bearer ', '').trim();
    const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    const user = await getUserById(payload.sub);

    req.user = toSafeUser(user);
    return next();
  },
);
