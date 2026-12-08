import express from "express";
import { getAllController, getDetailDate } from "../controllers/schedule.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { veryToken } from "../middlewares/auth.middleware.js";
import { cacheMiddleware, clearCacheMiddleware } from "../middlewares/cache.middleware.js";
const scheduleRouter = express.Router()
scheduleRouter.get("/", cacheMiddleware(600), getAllController)
scheduleRouter.get("/:date/", veryToken, cacheMiddleware(600), getDetailDate)
export default scheduleRouter

