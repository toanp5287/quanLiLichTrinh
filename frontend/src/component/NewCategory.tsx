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
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";

const COLORS = [
    "#3b82f6",
    "#8b5cf6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#0ea5e9",
    "#ec4899",
    "#f97316",
    "#14b8a6",
    "#6366f1",
    "#84cc16",
    "#64748b",
];

const ICONS: { value: string; Icon: LucideIcon }[] = [
    { value: "briefcase", Icon: Briefcase },
    { value: "book-open", Icon: BookOpen },
    { value: "dumbbell", Icon: Dumbbell },
    { value: "user", Icon: User },
    { value: "home", Icon: Home },
    { value: "heart", Icon: Heart },
    { value: "code", Icon: Code },
    { value: "shopping-bag", Icon: ShoppingBag },
    { value: "coffee", Icon: Coffee },
    { value: "folder", Icon: Folder },
];

interface CreateCategoryPayload {
    name: string;
    color: string;
    icon: string;
}

function NewCategory() {
    const { t } = useTranslation();
    const useQueryClident = useQueryClient();
    const [name, setName] = useState("");
    const [color, setColor] = useState(COLORS[0]);
    const [icon, setIcon] = useState(ICONS[0].value);
    const [, setErrorMsg] = useState("");

    const createCategoryMutation = useMutation({
        mutationFn: async (payload: CreateCategoryPayload) => {
            const res = await axiosClient.post("/api/category", payload);
            return res.data;
        },
        onSuccess: () => {
            useQueryClident.invalidateQueries({ queryKey: ["categories"] });
            setName("");
            setColor(COLORS[0]);
            setIcon(ICONS[0].value);
            setErrorMsg("");
        },
        onError: (err: any) => {
            setErrorMsg(err?.response?.data?.message || t("categories.errorCreate"));
        },
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmedName = name.trim();
        if (!trimmedName) {
            setErrorMsg(t("categories.errorNameRequired"));
            return;
        }
        setErrorMsg("");
        createCategoryMutation.mutate({
            name: trimmedName,
            color,
            icon,
        });
    };

    return (
        <aside className="side-column">
            <form className="panel" onSubmit={handleSubmit}>
                <div className="panel-header">
                    <h2>{t("categories.createTitle")}</h2>
                </div>

                <div className="form-group">
                    <label htmlFor="cat-name">{t("categories.nameLabel")}</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        id="cat-name"
                        type="text"
                        placeholder={t("categories.namePlaceholder")}
                    />
                </div>

                <div className="form-group">
                    <label>{t("categories.colorLabel")}</label>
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
                    <label>{t("categories.iconLabel")}</label>
                    <div
                        className="icon-picker"
                        style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                    >
                        {ICONS.map(({ value, Icon }) => {
                            const isSelected = icon === value;
                            const iconLabel = t(`categories.icons.${value}`);
                            return (
                                <button
                                    key={value}
                                    type="button"
                                    title={iconLabel}
                                    aria-label={iconLabel}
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
                    {t("categories.createBtn")}
                </button>
            </form>
        </aside>
    );
}

export default NewCategory;
