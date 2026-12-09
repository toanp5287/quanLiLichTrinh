import { prisma } from '../config/prisma.js';
export const getAllModel = async () => {
    return await prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
    });
};
export const singUpModel = async (email, password, fullName) => {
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
    });
    return newUser;
};
export const find = async (email) => {
    return await prisma.user.findUnique({ where: { email } });
};
export const updateRefreshToken = async (userId, refreshToken) => {
    return prisma.user.update({ where: { id: userId }, data: { refreshToken } });
};
export const findUserByRefreshToken = async (token) => {
    return prisma.user.findUnique({
        where: {
            refreshToken: token
        }
    });
};
export const revokeRefreshToken = async (hashedToken) => {
    return prisma.user.updateMany({
        where: {
            refreshToken: hashedToken,
        },
        data: {
            refreshToken: null,
        },
    });
};
export const editUserModel = async (id, fullName, email) => {
    return prisma.user.update({
        where: { id: id }, data: {
            fullName: fullName,
            email: email
        }
    });
};
export const updateUserLanguageModel = async (id, language) => {
    return prisma.user.update({
        where: { id },
        data: { language },
        select: {
            id: true,
            email: true,
            fullName: true,
            language: true,
        },
    });
};
//# sourceMappingURL=User.model.js.map