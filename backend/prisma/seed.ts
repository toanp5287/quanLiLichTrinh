import bcrypt from "bcrypt";
// Import đúng biến prisma đã cấu hình adapter (Prisma 7) trong dự án của bạn
// Nếu file nằm ở backend/src/config/prisma.ts
import { prisma } from "../src/config/prisma.js";

async function main() {
    console.log("Đang tạo dữ liệu mẫu...");

    // 1. Tạo User mẫu (mật khẩu: 123456)
    const hashedPassword = await bcrypt.hash("123456", 10);

    const user = await prisma.user.upsert({
        where: { email: "demo@gmail.com" },
        update: {},
        create: {
            email: "demo@gmail.com",
            password: hashedPassword,
            fullName: "Nguyễn Văn A",
        },
    });

    // 2. Tạo 4 Category mẫu
    const categoriesData = [
        { name: "Công việc", color: "#3B82F6", icon: "briefcase", userId: user.id },
        { name: "Học tập", color: "#8B5CF6", icon: "book-open", userId: user.id },
        { name: "Sức khỏe", color: "#10B981", icon: "dumbbell", userId: user.id },
        { name: "Cá nhân", color: "#F59E0B", icon: "user", userId: user.id },
    ];

    const categories = await Promise.all(
        categoriesData.map((cat) => prisma.category.create({ data: cat }))
    );

    const [workCat, studyCat, healthCat, personalCat] = categories;

    // Helper tạo ngày (hôm qua, hôm nay, ngày mai)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    // 3. Tạo 6 Schedule mẫu
    await prisma.schedule.createMany({
        data: [
            {
                title: "Họp Daily Standup team Backend",
                description: "Báo cáo tiến độ API Auth và Cache",
                date: today,
                startTime: "09:00",
                endTime: "09:30",
                durationMin: 30,
                status: "DONE",
                priority: "HIGH",
                isRecurring: true,
                userId: user.id,
                categoryId: workCat.id,
            },
            {
                title: "Hoàn thiện API Refresh Token",
                description: "Hash token bằng SHA-256 trước khi lưu DB",
                date: today,
                startTime: "10:00",
                endTime: "12:00",
                durationMin: 120,
                status: "IN_PROGRESS",
                priority: "HIGH",
                isRecurring: false,
                userId: user.id,
                categoryId: workCat.id,
            },
            {
                title: "Chạy bộ công viên",
                description: "Chạy 5km quanh hồ",
                date: today,
                startTime: "17:30",
                endTime: "18:15",
                durationMin: 45,
                status: "TODO",
                priority: "MEDIUM",
                isRecurring: true,
                userId: user.id,
                categoryId: healthCat.id,
            },
            {
                title: "Ôn tập Prisma & PostgreSQL",
                description: "Đọc tài liệu về indexing và query optimization",
                date: tomorrow,
                startTime: "20:00",
                endTime: "21:30",
                durationMin: 90,
                status: "TODO",
                priority: "MEDIUM",
                isRecurring: false,
                userId: user.id,
                categoryId: studyCat.id,
            },
            {
                title: "Đi siêu thị mua đồ tuần mới",
                description: "Mua rau, thịt, sữa và hoa quả",
                date: tomorrow,
                startTime: "18:00",
                endTime: "19:00",
                durationMin: 60,
                status: "TODO",
                priority: "LOW",
                isRecurring: false,
                userId: user.id,
                categoryId: personalCat.id,
            },
            {
                title: "Đọc sách 30 phút",
                description: "Đọc chương 4 Clean Code",
                date: yesterday,
                startTime: "22:00",
                endTime: "22:30",
                durationMin: 30,
                status: "MISSED",
                priority: "LOW",
                isRecurring: true,
                userId: user.id,
                categoryId: studyCat.id,
            },
        ],
    });

    console.log("Tạo dữ liệu mẫu thành công! (Email: demo@gmail.com / Pass: 123456)");
}

main()
    .catch((e) => {
        console.error("Lỗi khi seed:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });