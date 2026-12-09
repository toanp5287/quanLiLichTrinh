export const validate = (schema) => {
    return (req, res, next) => {
        const parsed = schema.safeParse(req.body);
        if (!parsed.success) {
            const fieldErrors = parsed.error.flatten().fieldErrors;
            const firstMessage = Object.values(fieldErrors).flat().find(Boolean) || "Dữ liệu không hợp lệ";
            return res.status(400).json({
                success: false,
                message: firstMessage,
                errors: fieldErrors,
            });
        }
        req.body = parsed.data;
        next();
    };
};
//# sourceMappingURL=validate.middleware.js.map