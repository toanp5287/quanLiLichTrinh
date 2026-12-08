import { email, z } from "zod";

export const registerSchema = z.object({
    email: z.string().email('Email không hợp lệ'),
    password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
    fullName: z.string().min(1, 'Vui lòng nhập họ và tên')
})
export const loginSchema = z.object({
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
    confirmPassword: z.string().min(6, 'Vui lòng nhập lại mật khẩu'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu không khớp",
    path: ["confirmPassword"]
})
export const categorySchema = z.object({
    name: z.string().trim().min(1, "Tên không được để trống"),
    color: z.string().trim().regex(/^#[0-9A-Fa-f]{6}$/, "Mã màu không hợp lệ"),
    icon: z.string().trim().min(1, "Icon không được để trống"),
});