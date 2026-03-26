import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';

const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  return res.status(StatusCodes.OK).json({
    message: 'Mashona Logistics API is healthy',
    success: true,
  });
});

export { healthRouter };
