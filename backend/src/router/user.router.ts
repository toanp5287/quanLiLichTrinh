import express from "express";
import { getAll, singUp, singin, logout, refreshTokenController, getMe } from "../controllers/user.controller.js";
import { registerSchema, loginSchema } from "../validate/user.validate.js";
import { validate } from "../middlewares/validate.middleware.js";
import { veryToken } from "../middlewares/auth.middleware.js";
import { cacheMiddleware } from "../middlewares/cache.middleware.js";
const userRouter = express.Router()
userRouter.get("/", getAll)
userRouter.post("/singUp", validate(registerSchema), singUp)
userRouter.post("/singIn", validate(loginSchema), singin)
userRouter.post("/refresh-token", refreshTokenController)
userRouter.post("/logout", logout)
userRouter.get("/me", veryToken, cacheMiddleware(300), getMe)

export default userRouter