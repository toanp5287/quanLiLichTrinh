import { email, z } from "zod";
export const registerSchema = z.object({
    email: z.string().email('Email không hợp lệ'),
    password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
    fullName: z.string().min(1, 'Vui lòng nhập họ và tên')
});
export const loginSchema = z.object({
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
    confirmPassword: z.string().min(6, 'Vui lòng nhập lại mật khẩu'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu không khớp",
    path: ["confirmPassword"]
});
export const categorySchema = z.object({
    name: z.string().trim().min(1, "Tên không được để trống"),
    color: z.string().trim().regex(/^#[0-9A-Fa-f]{6}$/, "Mã màu không hợp lệ"),
    icon: z.string().trim().min(1, "Icon không được để trống"),
});
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;
export const createScheduleSchema = z.object({
    title: z.string().trim().min(1, "Tên công việc không được để trống"),
    description: z.string().trim().optional().nullable(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Định dạng ngày không hợp lệ (YYYY-MM-DD)"),
    startTime: z.string().regex(timeRegex, "Giờ bắt đầu không hợp lệ (HH:mm)"),
    endTime: z.string().regex(timeRegex, "Giờ kết thúc không hợp lệ (HH:mm)"),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE", "MISSED"]).optional(),
    categoryId: z.string().uuid("Danh mục không hợp lệ").optional().nullable(),
}).refine((data) => data.endTime > data.startTime, {
    message: "Giờ kết thúc phải sau giờ bắt đầu",
    path: ["endTime"],
});
export const updateScheduleSchema = z.object({
    title: z.string().trim().min(1, "Tên công việc không được để trống").optional(),
    description: z.string().trim().optional().nullable(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Định dạng ngày không hợp lệ (YYYY-MM-DD)").optional(),
    startTime: z.string().regex(timeRegex, "Giờ bắt đầu không hợp lệ (HH:mm)").optional(),
    endTime: z.string().regex(timeRegex, "Giờ kết thúc không hợp lệ (HH:mm)").optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE", "MISSED"]).optional(),
    categoryId: z.string().uuid("Danh mục không hợp lệ").optional().nullable(),
}).refine((data) => !data.startTime || !data.endTime || data.endTime > data.startTime, {
    message: "Giờ kết thúc phải sau giờ bắt đầu",
    path: ["endTime"],
});
export const validateEditUser = z.object({
    email: z.string().email('Email không hợp lệ'),
    fullName: z.string().min(1, 'Vui lòng nhập họ và tên')
});
export const validateUpdateLanguage = z.object({
    language: z.enum(["vi", "en", "ja", "ko", "zh"]),
});
//# sourceMappingURL=user.validate.js.map