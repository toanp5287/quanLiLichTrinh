import express from 'express';
import userRouter from './user.router.js';
import categoryRouter from './category.router.js';
import scheduleRouter from './schedule.router.js';
import telegramRouter from './telegram.route.js';
import cronRouter from './cron.route.js';
const router = express.Router();
router.use('/user', userRouter);
router.use('/users', userRouter);
router.use('/category', categoryRouter);
router.use('/schedule', scheduleRouter);
router.use("/telegram", telegramRouter);
router.use("/cron", cronRouter);
export default router;
//# sourceMappingURL=index.js.map