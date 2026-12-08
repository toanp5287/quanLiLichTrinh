import { getAll, getOne, createCategoryModel, deleteOneModel } from "../models/Category.model.js";
export const getAllCategory = async (req, res) => {
    try {
        const id = req.user?.id;
        const categoryUser = await getOne(id);
        return res.status(200).json({
            success: true,
            data: categoryUser,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
};
export const createCategory = async (req, res) => {
    try {
        const id = req.user?.id;
        const { name, color, icon } = req.body;
        const data = await createCategoryModel(id, name, color, icon);
        return res.status(200).json({
            success: true,
            data: data,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
};
export const deleteOne = async (req, res) => {
    try {
        const id = req.params.id;
        const data = await deleteOneModel(id);
        return res.status(200).json({
            success: true,
            data: data,
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
};
//# sourceMappingURL=category.controller.js.map