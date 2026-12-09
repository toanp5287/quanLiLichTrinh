
import { prisma } from '../config/prisma.js';

export const getAllModel = async () => {
    return await prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
    });
};
export const singUpModel = async (email: string, password: string, fullName: string) => {
    const newUser = await prisma.user.create({
        data: {
            email,
            password,
            fullName
        },
        select: {
            id: true,
            email: true,
            fullName: true,
            language: true,
            createdAt: true,
        },
    })
    return newUser
}

export const find = async (email: string) => {

    return await prisma.user.findUnique({ where: { email } })

}

export const updateRefreshToken = async (userId: string, refreshToken: string | null) => {

    return prisma.user.update({ where: { id: userId }, data: { refreshToken } })

}

export const findUserByRefreshToken = async (token: string) => {
    return prisma.user.findUnique({
        where: {
            refreshToken: token
        }
    })
}

export const revokeRefreshToken = async (hashedToken: string) => {
    return prisma.user.updateMany({
        where: {
            refreshToken: hashedToken,
        },
        data: {
            refreshToken: null,
        },
    });
};

export const editUserModel = async (id: string, fullName: string, email: string) => {
    return prisma.user.update({
        where: { id: id }, data: {
            fullName: fullName,
            email: email
        }
    })
}

export const updateUserLanguageModel = async (id: string, language: string) => {
    return prisma.user.update({
        where: { id },
        data: { language },
        select: {
            id: true,
            email: true,
            fullName: true,
            language: true,
        },
    })
}