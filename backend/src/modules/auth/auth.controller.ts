import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

import { loginUser, registerUser } from './auth.service';

export const register = async (req: Request, res: Response) => {
  const authPayload = await registerUser(req.body);

  return res.status(StatusCodes.CREATED).json({
    data: authPayload,
    message: 'Account created successfully',
    success: true,
  });
};

export const login = async (req: Request, res: Response) => {
  const authPayload = await loginUser(req.body);

  return res.status(StatusCodes.OK).json({
    data: authPayload,
    message: 'Login successful',
    success: true,
  });
};

export const me = async (req: Request, res: Response) => {
  return res.status(StatusCodes.OK).json({
    data: req.user,
    message: 'Authenticated user fetched successfully',
    success: true,
  });
};
