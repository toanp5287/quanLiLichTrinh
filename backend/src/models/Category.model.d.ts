export declare const getAll: () => Promise<{
    id: string;
    name: string;
    color: string;
    icon: string | null;
    userId: string;
    createdAt: Date;
}[]>;
export declare const getOne: (idUser: string) => Promise<{
    id: string;
    name: string;
    color: string;
    icon: string | null;
    userId: string;
    createdAt: Date;
}[]>;
export declare const createCategoryModel: (id: string, name: string, color: string, icon: string) => Promise<{
    id: string;
    name: string;
    color: string;
    icon: string | null;
    userId: string;
    createdAt: Date;
}>;
export declare const deleteOneModel: (id: string) => Promise<{
    id: string;
    name: string;
    color: string;
    icon: string | null;
    userId: string;
    createdAt: Date;
}>;
//# sourceMappingURL=Category.model.d.ts.map