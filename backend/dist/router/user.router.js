import express from "express";
import { getAll, singUp, singin, logout, refreshTokenController, getMe, editUser, updateLanguage } from "../controllers/user.controller.js";
import { registerSchema, loginSchema, validateEditUser, validateUpdateLanguage } from "../validate/user.validate.js";
import { validate } from "../middlewares/validate.middleware.js";
import { veryToken } from "../middlewares/auth.middleware.js";
import { cacheMiddleware, } from "../middlewares/cache.middleware.js";
import { clearCacheMiddleware } from "../middlewares/cache.middleware.js";
const userRouter = express.Router();
userRouter.get("/", getAll);
userRouter.post("/singUp", validate(registerSchema), singUp);
userRouter.post("/singIn", validate(loginSchema), singin);
userRouter.post("/refresh-token", refreshTokenController);
userRouter.post("/logout", logout);
userRouter.get("/me", veryToken, cacheMiddleware(300), getMe);
userRouter.put("/me", veryToken, validate(validateEditUser), clearCacheMiddleware("/api/user"), editUser);
userRouter.patch("/language", veryToken, validate(validateUpdateLanguage), clearCacheMiddleware("/api/user"), updateLanguage);
export default userRouter;
//# sourceMappingURL=user.router.js.map