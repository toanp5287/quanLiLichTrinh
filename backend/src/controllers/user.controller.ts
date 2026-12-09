import type { Request, Response } from "express"
import { getAllModel, singUpModel, find, updateRefreshToken, findUserByRefreshToken, revokeRefreshToken, editUserModel, updateUserLanguageModel } from "../models/User.model.js"
import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";
import { config } from "dotenv";
import NodeCache from "node-cache";
import { hashToken } from "../utils/hashToken.js";
import { deleteCacheByPrefix } from "../utils/cache.js";
import { prisma } from '../config/prisma.js'
const cache = new NodeCache({ stdTTL: 300 })

config();
interface User {
    id: string
    email: string,
    fullName: string,
}
export const getAll = async (req: Request, res: Response) => {

    try {
        const users = await getAllModel()
        return res.status(200).json({
            success: true,
            data: users,
        });
    } catch (error) {

        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}

export const singUp = async (req: Request, res: Response) => {
    try {
        const { email, password, fullName } = req.body

        const checkEmail = await find(email)
        if (!!checkEmail) {
            return res.status(404).json({
                success: true,
                message: "email đã tồn tại"
            });
        }
        const passwordHash = await bcrypt.hash(password, 10)

        const newUser = await singUpModel(email, passwordHash, fullName)
        return res.status(201).json({
            success: true,
            data: newUser,
            message: "tạo tài khoản thành công"
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}

const generateTokens = async (payload: { id: string; email: string; fullName: string }) => {
    const accessToken = Jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: (process.env.JWT_EXPIRES_IN) as NonNullable<Jwt.SignOptions["expiresIn"]> })
    const refreshToken = Jwt.sign({ id: payload.id, email: payload.email, fullName: payload.fullName }, process.env.JWT_REFRESH_SECRET as string, { expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN) as NonNullable<Jwt.SignOptions["expiresIn"]> })

    return { accessToken, refreshToken }

}

export const singin = async (req: Request, res: Response,) => {
    try {
        const { email, password } = req.body

        const checkEmail = await find(email)
        if (!checkEmail) {
            return res.status(404).json({
                success: true,
                message: "email không tồn tại"
            });
        }
        const passwodCheck = await bcrypt.compare(password, checkEmail.password)
        if (!passwodCheck) {
            return res.status(404).json({
                success: true,
                message: "mật khẩu không đúng"
            });
        }
        const { accessToken, refreshToken } = await generateTokens({
            id: checkEmail.id,
            email: checkEmail.email,
            fullName: checkEmail.fullName,
        });
        const hashedToken = hashToken(refreshToken);
        await updateRefreshToken(checkEmail.id, hashedToken)


        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        return res.status(201).json({
            success: true,
            data: accessToken,
            language: checkEmail.language,
            message: "ĐĂNG NHẬP THÀNH CÔNG"
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}

export const refreshTokenController = async (req: Request, res: Response) => {
    try {
        const token = req.cookies?.refreshToken

        if (!token) {
            return res.status(401).json({ success: false, message: "Không tìm thấy refresh token" });
        }

        const hashedToken = hashToken(token);

        const user = await findUserByRefreshToken(hashedToken);

        if (!user) {
            return res.status(403).json({ success: false, message: "Refresh token không hợp lệ" });
        }


        const { accessToken, } = await generateTokens({
            id: user.id,
            email: user.email,
            fullName: user.fullName,
        })
        return res.status(200).json({
            success: true,
            accessToken,
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}


// logout 

export const logout = async (req: Request, res: Response) => {
    try {
        const token = req.cookies?.refreshToken

        if (token) {
            const hashedToken = hashToken(token);
            const user = await findUserByRefreshToken(hashedToken);
            if (user) {
                deleteCacheByPrefix(`cache:${user.id}:`);
            }
            await revokeRefreshToken(hashedToken);
        }
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
        })
        return res.status(200).json({
            success: true,
            message: "Đăng xuất thành công",
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}


export const getMe = async (req: Request, res: Response) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user!.id },
        select: { id: true, fullName: true, email: true, language: true },
    });
    return res.status(200).json({ success: true, data: user });
};
export const editUser = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id as string
        const { fullName, email } = req.body

        const data = await editUserModel(userId, fullName, email)
        return res.status(200).json({
            success: true,
            data: data,
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}

export const updateLanguage = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Chưa đăng nhập",
            });
        }

        const { language } = req.body as { language: string };
        const data = await updateUserLanguageModel(userId, language);

        return res.status(200).json({
            success: true,
            data,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Lỗi server",
        });
    }
};