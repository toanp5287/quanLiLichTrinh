import type { Request, Response, NextFunction } from "express";
import Jwt from "jsonwebtoken";
import { config } from "dotenv";

config();

export interface JwtPayload {
    id: string,
    email: string,
    name: string
}

declare global {

    namespace Express {
        interface Request {
            user?: JwtPayload
        }
    }
}
export const veryToken = (req: Request, res: Response, next: NextFunction) => {

    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Không tìm thấy token xác thực",
            });
        }

        const token = authHeader.split(" ")[1]
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token không hợp lệ",
            });
        }
        const decoded = Jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

        req.user = decoded;
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token không hợp lệ hoặc đã hết hạn",
        });
    }
}
