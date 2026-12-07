import { useState, type FormEvent } from "react";
import {
    Briefcase,
    BookOpen,
    Dumbbell,
    User,
    Folder,
    Home,
    Heart,
    Code,
    ShoppingBag,
    Coffee,
    type LucideIcon,
} from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";
const COLORS = [
    "#3b82f6", // Xanh dương
    "#8b5cf6", // Tím
    "#10b981", // Xanh ngọc
    "#f59e0b", // Vàng cam
    "#ef4444", // Đỏ
    "#0ea5e9", // Xanh da trời
    "#ec4899", // Hồng
    "#f97316", // Cam đậm
    "#14b8a6", // Xanh mòng két
    "#6366f1", // Chàm
    "#84cc16", // Xanh lá mạ
    "#64748b", // Xám xanh
];

const ICONS: { value: string; label: string; Icon: LucideIcon }[] = [
    { value: "briefcase", label: "Công việc", Icon: Briefcase },
    { value: "book-open", label: "Học tập", Icon: BookOpen },
    { value: "dumbbell", label: "Thể thao", Icon: Dumbbell },
    { value: "user", label: "Cá nhân", Icon: User },
    { value: "home", label: "Gia đình", Icon: Home },
    { value: "heart", label: "Sức khỏe", Icon: Heart },
    { value: "code", label: "Lập trình", Icon: Code },
    { value: "shopping-bag", label: "Mua sắm", Icon: ShoppingBag },
    { value: "coffee", label: "Giải trí", Icon: Coffee },
    { value: "folder", label: "Khác", Icon: Folder },
];
interface CreateCategoryPayload {
    name: string;
    color: string;
    icon: string;
}
function NewCategory() {
    const useQueryClident = useQueryClient()
    const [name, setName] = useState("");
    const [color, setColor] = useState(COLORS[0]);
    const [icon, setIcon] = useState(ICONS[0].value);
    const [errorMsg, setErrorMsg] = useState("");
    const createCategoryMutation = useMutation({
        mutationFn: async (payload: CreateCategoryPayload) => {
            const res = await axiosClient.post("/api/category", payload);
            return res.data;
        },
        onSuccess: () => {
            useQueryClident.invalidateQueries({ queryKey: ['categories'] })
            setName("");
            setColor(COLORS[0]);
            setIcon(ICONS[0].value);
            setErrorMsg("");
        }, onError: (err: any) => {
            setErrorMsg(err?.response?.data?.message || "Tạo danh mục thất bại");
        },
    })

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmedName = name.trim();
        if (!trimmedName) {
            setErrorMsg("Vui lòng nhập tên danh mục");
            return;
        }
        setErrorMsg("");
        createCategoryMutation.mutate({
            name: trimmedName,
            color,
            icon,
        });

    }
    return (
        <aside className="side-column">
            <form className="panel" onSubmit={handleSubmit}>
                <div className="panel-header">
                    <h2>Tạo danh mục mới</h2>
                </div>

                <div className="form-group">
                    <label htmlFor="cat-name">Tên danh mục</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        id="cat-name"
                        type="text"
                        placeholder="VD: Thể thao, Gia đình..."
                    />
                </div>

                <div className="form-group">
                    <label>Chọn màu nhận diện</label>
                    <div className="color-picker">
                        {COLORS.map((c) => (
                            <label className="swatch" key={c}>
                                <input
                                    type="radio"
                                    name="cat-color"
                                    value={c}
                                    checked={color === c}
                                    onChange={(e) => setColor(e.target.value)}
                                />
                                <span style={{ background: c }}></span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label>Chọn biểu tượng</label>
                    <div
                        className="icon-picker"
                        style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                    >
                        {ICONS.map(({ value, label, Icon }) => {
                            const isSelected = icon === value;
                            return (
                                <button
                                    key={value}
                                    type="button"
                                    title={label}
                                    onClick={() => setIcon(value)}
                                    style={{
                                        width: "36px",
                                        height: "36px",
                                        borderRadius: "8px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        border: isSelected ? `2px solid ${color}` : "1px solid #334155",
                                        background: isSelected ? `${color}22` : "transparent",
                                        color: isSelected ? color : "inherit",
                                    }}
                                >
                                    <Icon size={18} />
                                </button>
                            );
                        })}
                    </div>
                </div>

                <button type="submit" className="btn-primary">
                    + Tạo danh mục
                </button>
            </form>
        </aside>
    );
}

export default NewCategory;