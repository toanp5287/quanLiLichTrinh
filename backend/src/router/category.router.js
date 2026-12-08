import express from "express";
import { getAllCategory, createCategory, deleteOne } from "../controllers/category.controller.js";
import { categorySchema } from "../validate/user.validate.js";
import { validate } from "../middlewares/validate.middleware.js";
import { veryToken } from "../middlewares/auth.middleware.js";
import { cacheMiddleware, clearCacheMiddleware } from "../middlewares/cache.middleware.js";
const categoryRouter = express.Router();
categoryRouter.get("/", veryToken, cacheMiddleware(600), getAllCategory);
categoryRouter.post("/", veryToken, validate(categorySchema), clearCacheMiddleware("/api/category"), createCategory);
categoryRouter.delete("/:id", veryToken, clearCacheMiddleware("/api/category"), deleteOne);
export default categoryRouter;
//# sourceMappingURL=category.router.js.map