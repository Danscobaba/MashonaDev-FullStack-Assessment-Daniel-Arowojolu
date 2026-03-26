import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

import { getDashboardPayload } from './dashboard.service';

export const getDashboard = async (req: Request, res: Response) => {
  const payload = await getDashboardPayload(req.user!.id);

  return res.status(StatusCodes.OK).json({
    data: {
      ...payload,
      user: req.user,
    },
    message: 'Dashboard data fetched successfully',
    success: true,
  });
};
