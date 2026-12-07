import { getAll, getOne, createCategoryModel, deleteOneModel } from "../models/Category.model.js";
import type { Request, Response } from "express";

export const getAllCategory = async (req: Request, res: Response) => {
    try {
        const id = req.user?.id as string
        const categoryUser = await getOne(id)

        return res.status(200).json({
            success: true,
            data: categoryUser,
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}

export const createCategory = async (req: Request, res: Response) => {
    try {
        const id = req.user?.id as string
        const { name, color, icon } = req.body
        const data = await createCategoryModel(id, name, color, icon)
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

export const deleteOne = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string

        const data = await deleteOneModel(id)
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
