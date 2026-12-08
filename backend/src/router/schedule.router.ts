import express from "express";
import {
    createScheduleController,
    deleteScheduleController,
    getAllController,
    getDetailDate,
    getScheduleStatsController,
    updateScheduleController,
} from "../controllers/schedule.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { veryToken } from "../middlewares/auth.middleware.js";
import { cacheMiddleware, clearCacheMiddleware } from "../middlewares/cache.middleware.js";
import { createScheduleSchema, updateScheduleSchema } from "../validate/user.validate.js";

const scheduleRouter = express.Router();
scheduleRouter.get("/", cacheMiddleware(600), getAllController);
scheduleRouter.get("/stats", veryToken, cacheMiddleware(300), getScheduleStatsController);
scheduleRouter.get("/:date/", veryToken, cacheMiddleware(600), getDetailDate);
scheduleRouter.post(
    "/",
    veryToken,
    validate(createScheduleSchema),
    clearCacheMiddleware("/api/schedule"),
    createScheduleController
);
scheduleRouter.patch(
    "/:id",
    veryToken,
    validate(updateScheduleSchema),
    clearCacheMiddleware("/api/schedule"),
    updateScheduleController
);
scheduleRouter.delete(
    "/:id",
    veryToken,
    clearCacheMiddleware("/api/schedule"),
    deleteScheduleController
);
export default scheduleRouter;

