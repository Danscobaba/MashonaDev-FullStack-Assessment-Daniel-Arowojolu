import { Router } from 'express';

import { authenticate } from '../../middleware/authenticate';
import { asyncHandler } from '../../utils/async-handler';
import { getDashboard } from './dashboard.controller';

const dashboardRouter = Router();

dashboardRouter.use(authenticate);
dashboardRouter.get('/', asyncHandler(getDashboard));

export { dashboardRouter };
