import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";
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
    X,
    type LucideIcon,
} from "lucide-react";
import { useState } from "react";

interface Category {
    id: string;
    name: string;
    color: string;
    icon?: string | null;
}

const ICON_MAP: Record<string, LucideIcon> = {
    briefcase: Briefcase,
    "book-open": BookOpen,
    dumbbell: Dumbbell,
    user: User,
    home: Home,
    heart: Heart,
    code: Code,
    "shopping-bag": ShoppingBag,
    coffee: Coffee,
    folder: Folder,
};

function ListCategory() {
    const queryClient = useQueryClient();
    const [errorMsg, setErrorMsg] = useState("");

    const { data: categories = [], isLoading, isError } = useQuery<Category[]>({
        queryKey: ["categories"],
        queryFn: async () => (await axiosClient.get("/api/category")).data.data,
        staleTime: 5 * 60 * 1000,
        retry: false,
    });

    const deleteCategoryMutation = useMutation({
        mutationFn: async (id: string) =>
            (await axiosClient.delete(`/api/category/${id}`)).data,
        onSuccess: () => {
            setErrorMsg("");
            queryClient.invalidateQueries({ queryKey: ["categories"] });
        },
        onError: (err: any) => {
            setErrorMsg(err?.response?.data?.message || "Xóa danh mục thất bại");
        },
    });

    const handleDelete = (id: string, _name: string) => {
        // if (!window.confirm(`Bạn có chắc muốn xóa danh mục "${name}"?`)) return;
        setErrorMsg("");
        deleteCategoryMutation.mutate(id);
    };

    if (isLoading) return <p>Đang tải danh mục...</p>;
    if (isError) return <p>Không thể tải danh sách danh mục.</p>;
    if (categories.length === 0) return <p>Chưa có danh mục nào.</p>;

    return (
        <>
            {errorMsg && (
                <p style={{ color: "#ef4444", fontSize: "13px", marginBottom: "8px" }}>
                    {errorMsg}
                </p>
            )}

            <section className="cat-grid">
                {categories.map((element) => {
                    const IconComponent = element.icon
                        ? ICON_MAP[element.icon] || Folder
                        : Folder;

                    return (
                        <div className="cat-card" key={element.id}>
                            <div className="cat-top">
                                <span
                                    className="cat-dot"
                                    style={{ background: element.color }}
                                ></span>

                                <div className="cat-info">
                                    <h3 style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                        <IconComponent size={16} color={element.color} />
                                        {element.name}
                                    </h3>
                                    <p>12 nhiệm vụ • 9 đã xong</p>
                                </div>

                                <button
                                    type="button"
                                    className="icon-btn danger"
                                    data-tooltip="Xóa"
                                    aria-label={`Xóa danh mục ${element.name}`}
                                    disabled={deleteCategoryMutation.isPending}
                                    onClick={() => handleDelete(element.id, element.name)}
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="progress-track small">
                                <div
                                    className="progress-fill"
                                    style={{ width: "75%", background: element.color }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </section>
        </>
    );
}

export default ListCategory;