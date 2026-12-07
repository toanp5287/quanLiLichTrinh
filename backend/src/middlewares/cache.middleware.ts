import type { Request, Response, NextFunction } from "express";
import { cache, deleteCacheByPrefix } from "../utils/cache.js"

export const cacheMiddleware = (ttl: number = 300) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (req.method !== "GET") {
            return next();
        }

        const userId = req.user?.id || "guest";
        const key = `cache:${userId}:${req.originalUrl}`;

        const dataCache = cache.get(key);
        if (dataCache !== undefined) {
            return res.status(200).json(dataCache);
        }

        const originalJson = res.json.bind(res);

        res.json = (body: any) => {
            if (res.statusCode >= 200 && res.statusCode < 300) {
                cache.set(key, body, ttl);
            }
            return originalJson(body);
        };

        next();
    };
};

const MUTATION_METHODS = ["POST", "PUT", "PATCH", "DELETE"]

export const clearCacheMiddleware = (prefixes: string | string[]) => {

    const prefixList = Array.isArray(prefixes) ? prefixes : [prefixes];

    return (req: Request, res: Response, next: NextFunction) => {

        if (!MUTATION_METHODS.includes(req.method)) {
            return next()
        }
        res.on("finish", () => {

            if (res.statusCode >= 200 && res.statusCode < 300) {
                const userId = req.user?.id || "guest"
                prefixList.forEach((prefix) => {
                    deleteCacheByPrefix(`cache:${userId}:${prefix}`)
                })
            }
        }
        )
        next();
    }
}
/// cais nay gawn vao routtt nhamw xoas cathe khi thay doi 




