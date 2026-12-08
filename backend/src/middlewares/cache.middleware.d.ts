import type { Request, Response, NextFunction } from "express";
export declare const cacheMiddleware: (ttl?: number) => (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
export declare const clearCacheMiddleware: (prefixes: string | string[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=cache.middleware.d.ts.map