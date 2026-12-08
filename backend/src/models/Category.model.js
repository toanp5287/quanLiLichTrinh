import { prisma } from '../config/prisma.js';
export const getAll = async () => {
    return await prisma.category.findMany();
};
export const getOne = async (idUser) => {
    return await prisma.category.findMany({ where: { userId: idUser } });
};
export const createCategoryModel = async (id, name, color, icon) => {
    return prisma.category.create({
        data: {
            name: name,
            color: color,
            icon: icon,
            userId: id,
        }
    });
};
export const deleteOneModel = async (id) => {
    return await prisma.category.delete({ where: { id: id } });
};
//# sourceMappingURL=Category.model.js.map