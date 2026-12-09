import type { Request, Response } from "express";
export declare const getAll: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const singUp: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const singin: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const refreshTokenController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const logout: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getMe: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const editUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateLanguage: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=user.controller.d.ts.map