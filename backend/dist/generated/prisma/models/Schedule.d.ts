import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Schedule
 *
 */
export type ScheduleModel = runtime.Types.Result.DefaultSelection<Prisma.$SchedulePayload>;
export type AggregateSchedule = {
    _count: ScheduleCountAggregateOutputType | null;
    _avg: ScheduleAvgAggregateOutputType | null;
    _sum: ScheduleSumAggregateOutputType | null;
    _min: ScheduleMinAggregateOutputType | null;
    _max: ScheduleMaxAggregateOutputType | null;
};
export type ScheduleAvgAggregateOutputType = {
    durationMin: number | null;
    remindBeforeMin: number | null;
};
export type ScheduleSumAggregateOutputType = {
    durationMin: number | null;
    remindBeforeMin: number | null;
};
export type ScheduleMinAggregateOutputType = {
    id: string | null;
    title: string | null;
    description: string | null;
    date: Date | null;
    startTime: string | null;
    endTime: string | null;
    durationMin: number | null;
    status: $Enums.TaskStatus | null;
    priority: $Enums.Priority | null;
    isRecurring: boolean | null;
    userId: string | null;
    categoryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    remindBeforeMin: number | null;
    isReminded: boolean | null;
};
export type ScheduleMaxAggregateOutputType = {
    id: string | null;
    title: string | null;
    description: string | null;
    date: Date | null;
    startTime: string | null;
    endTime: string | null;
    durationMin: number | null;
    status: $Enums.TaskStatus | null;
    priority: $Enums.Priority | null;
    isRecurring: boolean | null;
    userId: string | null;
    categoryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    remindBeforeMin: number | null;
    isReminded: boolean | null;
};
export type ScheduleCountAggregateOutputType = {
    id: number;
    title: number;
    description: number;
    date: number;
    startTime: number;
    endTime: number;
    durationMin: number;
    status: number;
    priority: number;
    isRecurring: number;
    userId: number;
    categoryId: number;
    createdAt: number;
    updatedAt: number;
    remindBeforeMin: number;
    isReminded: number;
    _all: number;
};
export type ScheduleAvgAggregateInputType = {
    durationMin?: true;
    remindBeforeMin?: true;
};
export type ScheduleSumAggregateInputType = {
    durationMin?: true;
    remindBeforeMin?: true;
};
export type ScheduleMinAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    date?: true;
    startTime?: true;
    endTime?: true;
    durationMin?: true;
    status?: true;
    priority?: true;
    isRecurring?: true;
    userId?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
    remindBeforeMin?: true;
    isReminded?: true;
};
export type ScheduleMaxAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    date?: true;
    startTime?: true;
    endTime?: true;
    durationMin?: true;
    status?: true;
    priority?: true;
    isRecurring?: true;
    userId?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
    remindBeforeMin?: true;
    isReminded?: true;
};
export type ScheduleCountAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    date?: true;
    startTime?: true;
    endTime?: true;
    durationMin?: true;
    status?: true;
    priority?: true;
    isRecurring?: true;
    userId?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
    remindBeforeMin?: true;
    isReminded?: true;
    _all?: true;
};
export type ScheduleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Schedule to aggregate.
     */
    where?: Prisma.ScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Schedules to fetch.
     */
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Schedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Schedules.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Schedules
    **/
    _count?: true | ScheduleCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ScheduleAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ScheduleSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ScheduleMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ScheduleMaxAggregateInputType;
};
export type GetScheduleAggregateType<T extends ScheduleAggregateArgs> = {
    [P in keyof T & keyof AggregateSchedule]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSchedule[P]> : Prisma.GetScalarType<T[P], AggregateSchedule[P]>;
};
export type ScheduleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ScheduleWhereInput;
    orderBy?: Prisma.ScheduleOrderByWithAggregationInput | Prisma.ScheduleOrderByWithAggregationInput[];
    by: Prisma.ScheduleScalarFieldEnum[] | Prisma.ScheduleScalarFieldEnum;
    having?: Prisma.ScheduleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ScheduleCountAggregateInputType | true;
    _avg?: ScheduleAvgAggregateInputType;
    _sum?: ScheduleSumAggregateInputType;
    _min?: ScheduleMinAggregateInputType;
    _max?: ScheduleMaxAggregateInputType;
};
export type ScheduleGroupByOutputType = {
    id: string;
    title: string;
    description: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: $Enums.TaskStatus;
    priority: $Enums.Priority;
    isRecurring: boolean;
    userId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    remindBeforeMin: number;
    isReminded: boolean;
    _count: ScheduleCountAggregateOutputType | null;
    _avg: ScheduleAvgAggregateOutputType | null;
    _sum: ScheduleSumAggregateOutputType | null;
    _min: ScheduleMinAggregateOutputType | null;
    _max: ScheduleMaxAggregateOutputType | null;
};
export type GetScheduleGroupByPayload<T extends ScheduleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ScheduleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ScheduleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ScheduleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ScheduleGroupByOutputType[P]>;
}>>;
export type ScheduleWhereInput = {
    AND?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    OR?: Prisma.ScheduleWhereInput[];
    NOT?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    id?: Prisma.StringFilter<"Schedule"> | string;
    title?: Prisma.StringFilter<"Schedule"> | string;
    description?: Prisma.StringNullableFilter<"Schedule"> | string | null;
    date?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    startTime?: Prisma.StringFilter<"Schedule"> | string;
    endTime?: Prisma.StringFilter<"Schedule"> | string;
    durationMin?: Prisma.IntFilter<"Schedule"> | number;
    status?: Prisma.EnumTaskStatusFilter<"Schedule"> | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFilter<"Schedule"> | $Enums.Priority;
    isRecurring?: Prisma.BoolFilter<"Schedule"> | boolean;
    userId?: Prisma.StringFilter<"Schedule"> | string;
    categoryId?: Prisma.StringNullableFilter<"Schedule"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    remindBeforeMin?: Prisma.IntFilter<"Schedule"> | number;
    isReminded?: Prisma.BoolFilter<"Schedule"> | boolean;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    category?: Prisma.XOR<Prisma.CategoryNullableScalarRelationFilter, Prisma.CategoryWhereInput> | null;
};
export type ScheduleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    date?: Prisma.SortOrder;
    startTime?: Prisma.SortOrder;
    endTime?: Prisma.SortOrder;
    durationMin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isRecurring?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    remindBeforeMin?: Prisma.SortOrder;
    isReminded?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    category?: Prisma.CategoryOrderByWithRelationInput;
};
export type ScheduleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    OR?: Prisma.ScheduleWhereInput[];
    NOT?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    title?: Prisma.StringFilter<"Schedule"> | string;
    description?: Prisma.StringNullableFilter<"Schedule"> | string | null;
    date?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    startTime?: Prisma.StringFilter<"Schedule"> | string;
    endTime?: Prisma.StringFilter<"Schedule"> | string;
    durationMin?: Prisma.IntFilter<"Schedule"> | number;
    status?: Prisma.EnumTaskStatusFilter<"Schedule"> | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFilter<"Schedule"> | $Enums.Priority;
    isRecurring?: Prisma.BoolFilter<"Schedule"> | boolean;
    userId?: Prisma.StringFilter<"Schedule"> | string;
    categoryId?: Prisma.StringNullableFilter<"Schedule"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    remindBeforeMin?: Prisma.IntFilter<"Schedule"> | number;
    isReminded?: Prisma.BoolFilter<"Schedule"> | boolean;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    category?: Prisma.XOR<Prisma.CategoryNullableScalarRelationFilter, Prisma.CategoryWhereInput> | null;
}, "id">;
export type ScheduleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    date?: Prisma.SortOrder;
    startTime?: Prisma.SortOrder;
    endTime?: Prisma.SortOrder;
    durationMin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isRecurring?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    remindBeforeMin?: Prisma.SortOrder;
    isReminded?: Prisma.SortOrder;
    _count?: Prisma.ScheduleCountOrderByAggregateInput;
    _avg?: Prisma.ScheduleAvgOrderByAggregateInput;
    _max?: Prisma.ScheduleMaxOrderByAggregateInput;
    _min?: Prisma.ScheduleMinOrderByAggregateInput;
    _sum?: Prisma.ScheduleSumOrderByAggregateInput;
};
export type ScheduleScalarWhereWithAggregatesInput = {
    AND?: Prisma.ScheduleScalarWhereWithAggregatesInput | Prisma.ScheduleScalarWhereWithAggregatesInput[];
    OR?: Prisma.ScheduleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ScheduleScalarWhereWithAggregatesInput | Prisma.ScheduleScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Schedule"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Schedule"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Schedule"> | string | null;
    date?: Prisma.DateTimeWithAggregatesFilter<"Schedule"> | Date | string;
    startTime?: Prisma.StringWithAggregatesFilter<"Schedule"> | string;
    endTime?: Prisma.StringWithAggregatesFilter<"Schedule"> | string;
    durationMin?: Prisma.IntWithAggregatesFilter<"Schedule"> | number;
    status?: Prisma.EnumTaskStatusWithAggregatesFilter<"Schedule"> | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityWithAggregatesFilter<"Schedule"> | $Enums.Priority;
    isRecurring?: Prisma.BoolWithAggregatesFilter<"Schedule"> | boolean;
    userId?: Prisma.StringWithAggregatesFilter<"Schedule"> | string;
    categoryId?: Prisma.StringNullableWithAggregatesFilter<"Schedule"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Schedule"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Schedule"> | Date | string;
    remindBeforeMin?: Prisma.IntWithAggregatesFilter<"Schedule"> | number;
    isReminded?: Prisma.BoolWithAggregatesFilter<"Schedule"> | boolean;
};
export type ScheduleCreateInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
    user: Prisma.UserCreateNestedOneWithoutSchedulesInput;
    category?: Prisma.CategoryCreateNestedOneWithoutSchedulesInput;
};
export type ScheduleUncheckedCreateInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    userId: string;
    categoryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
};
export type ScheduleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    user?: Prisma.UserUpdateOneRequiredWithoutSchedulesNestedInput;
    category?: Prisma.CategoryUpdateOneWithoutSchedulesNestedInput;
};
export type ScheduleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ScheduleCreateManyInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    userId: string;
    categoryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
};
export type ScheduleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ScheduleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ScheduleListRelationFilter = {
    every?: Prisma.ScheduleWhereInput;
    some?: Prisma.ScheduleWhereInput;
    none?: Prisma.ScheduleWhereInput;
};
export type ScheduleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ScheduleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    startTime?: Prisma.SortOrder;
    endTime?: Prisma.SortOrder;
    durationMin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isRecurring?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    remindBeforeMin?: Prisma.SortOrder;
    isReminded?: Prisma.SortOrder;
};
export type ScheduleAvgOrderByAggregateInput = {
    durationMin?: Prisma.SortOrder;
    remindBeforeMin?: Prisma.SortOrder;
};
export type ScheduleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    startTime?: Prisma.SortOrder;
    endTime?: Prisma.SortOrder;
    durationMin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isRecurring?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    remindBeforeMin?: Prisma.SortOrder;
    isReminded?: Prisma.SortOrder;
};
export type ScheduleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    startTime?: Prisma.SortOrder;
    endTime?: Prisma.SortOrder;
    durationMin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isRecurring?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    remindBeforeMin?: Prisma.SortOrder;
    isReminded?: Prisma.SortOrder;
};
export type ScheduleSumOrderByAggregateInput = {
    durationMin?: Prisma.SortOrder;
    remindBeforeMin?: Prisma.SortOrder;
};
export type ScheduleCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutUserInput, Prisma.ScheduleUncheckedCreateWithoutUserInput> | Prisma.ScheduleCreateWithoutUserInput[] | Prisma.ScheduleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutUserInput | Prisma.ScheduleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ScheduleCreateManyUserInputEnvelope;
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
};
export type ScheduleUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutUserInput, Prisma.ScheduleUncheckedCreateWithoutUserInput> | Prisma.ScheduleCreateWithoutUserInput[] | Prisma.ScheduleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutUserInput | Prisma.ScheduleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ScheduleCreateManyUserInputEnvelope;
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
};
export type ScheduleUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutUserInput, Prisma.ScheduleUncheckedCreateWithoutUserInput> | Prisma.ScheduleCreateWithoutUserInput[] | Prisma.ScheduleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutUserInput | Prisma.ScheduleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ScheduleUpsertWithWhereUniqueWithoutUserInput | Prisma.ScheduleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ScheduleCreateManyUserInputEnvelope;
    set?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    disconnect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    delete?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    update?: Prisma.ScheduleUpdateWithWhereUniqueWithoutUserInput | Prisma.ScheduleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ScheduleUpdateManyWithWhereWithoutUserInput | Prisma.ScheduleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
};
export type ScheduleUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutUserInput, Prisma.ScheduleUncheckedCreateWithoutUserInput> | Prisma.ScheduleCreateWithoutUserInput[] | Prisma.ScheduleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutUserInput | Prisma.ScheduleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ScheduleUpsertWithWhereUniqueWithoutUserInput | Prisma.ScheduleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ScheduleCreateManyUserInputEnvelope;
    set?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    disconnect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    delete?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    update?: Prisma.ScheduleUpdateWithWhereUniqueWithoutUserInput | Prisma.ScheduleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ScheduleUpdateManyWithWhereWithoutUserInput | Prisma.ScheduleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
};
export type ScheduleCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutCategoryInput, Prisma.ScheduleUncheckedCreateWithoutCategoryInput> | Prisma.ScheduleCreateWithoutCategoryInput[] | Prisma.ScheduleUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutCategoryInput | Prisma.ScheduleCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.ScheduleCreateManyCategoryInputEnvelope;
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
};
export type ScheduleUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutCategoryInput, Prisma.ScheduleUncheckedCreateWithoutCategoryInput> | Prisma.ScheduleCreateWithoutCategoryInput[] | Prisma.ScheduleUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutCategoryInput | Prisma.ScheduleCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.ScheduleCreateManyCategoryInputEnvelope;
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
};
export type ScheduleUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutCategoryInput, Prisma.ScheduleUncheckedCreateWithoutCategoryInput> | Prisma.ScheduleCreateWithoutCategoryInput[] | Prisma.ScheduleUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutCategoryInput | Prisma.ScheduleCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.ScheduleUpsertWithWhereUniqueWithoutCategoryInput | Prisma.ScheduleUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.ScheduleCreateManyCategoryInputEnvelope;
    set?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    disconnect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    delete?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    update?: Prisma.ScheduleUpdateWithWhereUniqueWithoutCategoryInput | Prisma.ScheduleUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.ScheduleUpdateManyWithWhereWithoutCategoryInput | Prisma.ScheduleUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
};
export type ScheduleUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutCategoryInput, Prisma.ScheduleUncheckedCreateWithoutCategoryInput> | Prisma.ScheduleCreateWithoutCategoryInput[] | Prisma.ScheduleUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutCategoryInput | Prisma.ScheduleCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.ScheduleUpsertWithWhereUniqueWithoutCategoryInput | Prisma.ScheduleUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.ScheduleCreateManyCategoryInputEnvelope;
    set?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    disconnect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    delete?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    update?: Prisma.ScheduleUpdateWithWhereUniqueWithoutCategoryInput | Prisma.ScheduleUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.ScheduleUpdateManyWithWhereWithoutCategoryInput | Prisma.ScheduleUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type EnumTaskStatusFieldUpdateOperationsInput = {
    set?: $Enums.TaskStatus;
};
export type EnumPriorityFieldUpdateOperationsInput = {
    set?: $Enums.Priority;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type ScheduleCreateWithoutUserInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
    category?: Prisma.CategoryCreateNestedOneWithoutSchedulesInput;
};
export type ScheduleUncheckedCreateWithoutUserInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    categoryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
};
export type ScheduleCreateOrConnectWithoutUserInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.ScheduleCreateWithoutUserInput, Prisma.ScheduleUncheckedCreateWithoutUserInput>;
};
export type ScheduleCreateManyUserInputEnvelope = {
    data: Prisma.ScheduleCreateManyUserInput | Prisma.ScheduleCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ScheduleUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    update: Prisma.XOR<Prisma.ScheduleUpdateWithoutUserInput, Prisma.ScheduleUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ScheduleCreateWithoutUserInput, Prisma.ScheduleUncheckedCreateWithoutUserInput>;
};
export type ScheduleUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    data: Prisma.XOR<Prisma.ScheduleUpdateWithoutUserInput, Prisma.ScheduleUncheckedUpdateWithoutUserInput>;
};
export type ScheduleUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ScheduleScalarWhereInput;
    data: Prisma.XOR<Prisma.ScheduleUpdateManyMutationInput, Prisma.ScheduleUncheckedUpdateManyWithoutUserInput>;
};
export type ScheduleScalarWhereInput = {
    AND?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
    OR?: Prisma.ScheduleScalarWhereInput[];
    NOT?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
    id?: Prisma.StringFilter<"Schedule"> | string;
    title?: Prisma.StringFilter<"Schedule"> | string;
    description?: Prisma.StringNullableFilter<"Schedule"> | string | null;
    date?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    startTime?: Prisma.StringFilter<"Schedule"> | string;
    endTime?: Prisma.StringFilter<"Schedule"> | string;
    durationMin?: Prisma.IntFilter<"Schedule"> | number;
    status?: Prisma.EnumTaskStatusFilter<"Schedule"> | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFilter<"Schedule"> | $Enums.Priority;
    isRecurring?: Prisma.BoolFilter<"Schedule"> | boolean;
    userId?: Prisma.StringFilter<"Schedule"> | string;
    categoryId?: Prisma.StringNullableFilter<"Schedule"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Schedule"> | Date | string;
    remindBeforeMin?: Prisma.IntFilter<"Schedule"> | number;
    isReminded?: Prisma.BoolFilter<"Schedule"> | boolean;
};
export type ScheduleCreateWithoutCategoryInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
    user: Prisma.UserCreateNestedOneWithoutSchedulesInput;
};
export type ScheduleUncheckedCreateWithoutCategoryInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    userId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
};
export type ScheduleCreateOrConnectWithoutCategoryInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.ScheduleCreateWithoutCategoryInput, Prisma.ScheduleUncheckedCreateWithoutCategoryInput>;
};
export type ScheduleCreateManyCategoryInputEnvelope = {
    data: Prisma.ScheduleCreateManyCategoryInput | Prisma.ScheduleCreateManyCategoryInput[];
    skipDuplicates?: boolean;
};
export type ScheduleUpsertWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    update: Prisma.XOR<Prisma.ScheduleUpdateWithoutCategoryInput, Prisma.ScheduleUncheckedUpdateWithoutCategoryInput>;
    create: Prisma.XOR<Prisma.ScheduleCreateWithoutCategoryInput, Prisma.ScheduleUncheckedCreateWithoutCategoryInput>;
};
export type ScheduleUpdateWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    data: Prisma.XOR<Prisma.ScheduleUpdateWithoutCategoryInput, Prisma.ScheduleUncheckedUpdateWithoutCategoryInput>;
};
export type ScheduleUpdateManyWithWhereWithoutCategoryInput = {
    where: Prisma.ScheduleScalarWhereInput;
    data: Prisma.XOR<Prisma.ScheduleUpdateManyMutationInput, Prisma.ScheduleUncheckedUpdateManyWithoutCategoryInput>;
};
export type ScheduleCreateManyUserInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    categoryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
};
export type ScheduleUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    category?: Prisma.CategoryUpdateOneWithoutSchedulesNestedInput;
};
export type ScheduleUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ScheduleUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ScheduleCreateManyCategoryInput = {
    id?: string;
    title: string;
    description?: string | null;
    date: Date | string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status?: $Enums.TaskStatus;
    priority?: $Enums.Priority;
    isRecurring?: boolean;
    userId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    remindBeforeMin?: number;
    isReminded?: boolean;
};
export type ScheduleUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    user?: Prisma.UserUpdateOneRequiredWithoutSchedulesNestedInput;
};
export type ScheduleUncheckedUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ScheduleUncheckedUpdateManyWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    startTime?: Prisma.StringFieldUpdateOperationsInput | string;
    endTime?: Prisma.StringFieldUpdateOperationsInput | string;
    durationMin?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumTaskStatusFieldUpdateOperationsInput | $Enums.TaskStatus;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    isRecurring?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    remindBeforeMin?: Prisma.IntFieldUpdateOperationsInput | number;
    isReminded?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type ScheduleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    date?: boolean;
    startTime?: boolean;
    endTime?: boolean;
    durationMin?: boolean;
    status?: boolean;
    priority?: boolean;
    isRecurring?: boolean;
    userId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    remindBeforeMin?: boolean;
    isReminded?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.Schedule$categoryArgs<ExtArgs>;
}, ExtArgs["result"]["schedule"]>;
export type ScheduleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    date?: boolean;
    startTime?: boolean;
    endTime?: boolean;
    durationMin?: boolean;
    status?: boolean;
    priority?: boolean;
    isRecurring?: boolean;
    userId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    remindBeforeMin?: boolean;
    isReminded?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.Schedule$categoryArgs<ExtArgs>;
}, ExtArgs["result"]["schedule"]>;
export type ScheduleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    date?: boolean;
    startTime?: boolean;
    endTime?: boolean;
    durationMin?: boolean;
    status?: boolean;
    priority?: boolean;
    isRecurring?: boolean;
    userId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    remindBeforeMin?: boolean;
    isReminded?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.Schedule$categoryArgs<ExtArgs>;
}, ExtArgs["result"]["schedule"]>;
export type ScheduleSelectScalar = {
    id?: boolean;
    title?: boolean;
    description?: boolean;
    date?: boolean;
    startTime?: boolean;
    endTime?: boolean;
    durationMin?: boolean;
    status?: boolean;
    priority?: boolean;
    isRecurring?: boolean;
    userId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    remindBeforeMin?: boolean;
    isReminded?: boolean;
};
export type ScheduleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "description" | "date" | "startTime" | "endTime" | "durationMin" | "status" | "priority" | "isRecurring" | "userId" | "categoryId" | "createdAt" | "updatedAt" | "remindBeforeMin" | "isReminded", ExtArgs["result"]["schedule"]>;
export type ScheduleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.Schedule$categoryArgs<ExtArgs>;
};
export type ScheduleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.Schedule$categoryArgs<ExtArgs>;
};
export type ScheduleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.Schedule$categoryArgs<ExtArgs>;
};
export type $SchedulePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Schedule";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        category: Prisma.$CategoryPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        title: string;
        description: string | null;
        date: Date;
        startTime: string;
        endTime: string;
        durationMin: number;
        status: $Enums.TaskStatus;
        priority: $Enums.Priority;
        isRecurring: boolean;
        userId: string;
        categoryId: string | null;
        createdAt: Date;
        updatedAt: Date;
        remindBeforeMin: number;
        isReminded: boolean;
    }, ExtArgs["result"]["schedule"]>;
    composites: {};
};
export type ScheduleGetPayload<S extends boolean | null | undefined | ScheduleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SchedulePayload, S>;
export type ScheduleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ScheduleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ScheduleCountAggregateInputType | true;
};
export interface ScheduleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Schedule'];
        meta: {
            name: 'Schedule';
        };
    };
    /**
     * Find zero or one Schedule that matches the filter.
     * @param {ScheduleFindUniqueArgs} args - Arguments to find a Schedule
     * @example
     * // Get one Schedule
     * const schedule = await prisma.schedule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ScheduleFindUniqueArgs>(args: Prisma.SelectSubset<T, ScheduleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Schedule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ScheduleFindUniqueOrThrowArgs} args - Arguments to find a Schedule
     * @example
     * // Get one Schedule
     * const schedule = await prisma.schedule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ScheduleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ScheduleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Schedule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScheduleFindFirstArgs} args - Arguments to find a Schedule
     * @example
     * // Get one Schedule
     * const schedule = await prisma.schedule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ScheduleFindFirstArgs>(args?: Prisma.SelectSubset<T, ScheduleFindFirstArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Schedule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScheduleFindFirstOrThrowArgs} args - Arguments to find a Schedule
     * @example
     * // Get one Schedule
     * const schedule = await prisma.schedule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ScheduleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ScheduleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Schedules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScheduleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Schedules
     * const schedules = await prisma.schedule.findMany()
     *
     * // Get first 10 Schedules
     * const schedules = await prisma.schedule.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const scheduleWithIdOnly = await prisma.schedule.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ScheduleFindManyArgs>(args?: Prisma.SelectSubset<T, ScheduleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Schedule.
     * @param {ScheduleCreateArgs} args - Arguments to create a Schedule.
     * @example
     * // Create one Schedule
     * const Schedule = await prisma.schedule.create({
     *   data: {
     *     // ... data to create a Schedule
     *   }
     * })
     *
     */
    create<T extends ScheduleCreateArgs>(args: Prisma.SelectSubset<T, ScheduleCreateArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Schedules.
     * @param {ScheduleCreateManyArgs} args - Arguments to create many Schedules.
     * @example
     * // Create many Schedules
     * const schedule = await prisma.schedule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ScheduleCreateManyArgs>(args?: Prisma.SelectSubset<T, ScheduleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Schedules and returns the data saved in the database.
     * @param {ScheduleCreateManyAndReturnArgs} args - Arguments to create many Schedules.
     * @example
     * // Create many Schedules
     * const schedule = await prisma.schedule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Schedules and only return the `id`
     * const scheduleWithIdOnly = await prisma.schedule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ScheduleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ScheduleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Schedule.
     * @param {ScheduleDeleteArgs} args - Arguments to delete one Schedule.
     * @example
     * // Delete one Schedule
     * const Schedule = await prisma.schedule.delete({
     *   where: {
     *     // ... filter to delete one Schedule
     *   }
     * })
     *
     */
    delete<T extends ScheduleDeleteArgs>(args: Prisma.SelectSubset<T, ScheduleDeleteArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Schedule.
     * @param {ScheduleUpdateArgs} args - Arguments to update one Schedule.
     * @example
     * // Update one Schedule
     * const schedule = await prisma.schedule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ScheduleUpdateArgs>(args: Prisma.SelectSubset<T, ScheduleUpdateArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Schedules.
     * @param {ScheduleDeleteManyArgs} args - Arguments to filter Schedules to delete.
     * @example
     * // Delete a few Schedules
     * const { count } = await prisma.schedule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ScheduleDeleteManyArgs>(args?: Prisma.SelectSubset<T, ScheduleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Schedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScheduleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Schedules
     * const schedule = await prisma.schedule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ScheduleUpdateManyArgs>(args: Prisma.SelectSubset<T, ScheduleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Schedules and returns the data updated in the database.
     * @param {ScheduleUpdateManyAndReturnArgs} args - Arguments to update many Schedules.
     * @example
     * // Update many Schedules
     * const schedule = await prisma.schedule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Schedules and only return the `id`
     * const scheduleWithIdOnly = await prisma.schedule.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends ScheduleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ScheduleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Schedule.
     * @param {ScheduleUpsertArgs} args - Arguments to update or create a Schedule.
     * @example
     * // Update or create a Schedule
     * const schedule = await prisma.schedule.upsert({
     *   create: {
     *     // ... data to create a Schedule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Schedule we want to update
     *   }
     * })
     */
    upsert<T extends ScheduleUpsertArgs>(args: Prisma.SelectSubset<T, ScheduleUpsertArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Schedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScheduleCountArgs} args - Arguments to filter Schedules to count.
     * @example
     * // Count the number of Schedules
     * const count = await prisma.schedule.count({
     *   where: {
     *     // ... the filter for the Schedules we want to count
     *   }
     * })
    **/
    count<T extends ScheduleCountArgs>(args?: Prisma.Subset<T, ScheduleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ScheduleCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Schedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScheduleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ScheduleAggregateArgs>(args: Prisma.Subset<T, ScheduleAggregateArgs>): Prisma.PrismaPromise<GetScheduleAggregateType<T>>;
    /**
     * Group by Schedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScheduleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends ScheduleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ScheduleGroupByArgs['orderBy'];
    } : {
        orderBy?: ScheduleGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ScheduleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetScheduleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Schedule model
     */
    readonly fields: ScheduleFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Schedule.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ScheduleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    category<T extends Prisma.Schedule$categoryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Schedule$categoryArgs<ExtArgs>>): Prisma.Prisma__CategoryClient<runtime.Types.Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the Schedule model
 */
export interface ScheduleFieldRefs {
    readonly id: Prisma.FieldRef<"Schedule", 'String'>;
    readonly title: Prisma.FieldRef<"Schedule", 'String'>;
    readonly description: Prisma.FieldRef<"Schedule", 'String'>;
    readonly date: Prisma.FieldRef<"Schedule", 'DateTime'>;
    readonly startTime: Prisma.FieldRef<"Schedule", 'String'>;
    readonly endTime: Prisma.FieldRef<"Schedule", 'String'>;
    readonly durationMin: Prisma.FieldRef<"Schedule", 'Int'>;
    readonly status: Prisma.FieldRef<"Schedule", 'TaskStatus'>;
    readonly priority: Prisma.FieldRef<"Schedule", 'Priority'>;
    readonly isRecurring: Prisma.FieldRef<"Schedule", 'Boolean'>;
    readonly userId: Prisma.FieldRef<"Schedule", 'String'>;
    readonly categoryId: Prisma.FieldRef<"Schedule", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Schedule", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Schedule", 'DateTime'>;
    readonly remindBeforeMin: Prisma.FieldRef<"Schedule", 'Int'>;
    readonly isReminded: Prisma.FieldRef<"Schedule", 'Boolean'>;
}
/**
 * Schedule findUnique
 */
export type ScheduleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which Schedule to fetch.
     */
    where: Prisma.ScheduleWhereUniqueInput;
};
/**
 * Schedule findUniqueOrThrow
 */
export type ScheduleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which Schedule to fetch.
     */
    where: Prisma.ScheduleWhereUniqueInput;
};
/**
 * Schedule findFirst
 */
export type ScheduleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which Schedule to fetch.
     */
    where?: Prisma.ScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Schedules to fetch.
     */
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Schedules.
     */
    cursor?: Prisma.ScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Schedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Schedules.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Schedules.
     */
    distinct?: Prisma.ScheduleScalarFieldEnum | Prisma.ScheduleScalarFieldEnum[];
};
/**
 * Schedule findFirstOrThrow
 */
export type ScheduleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which Schedule to fetch.
     */
    where?: Prisma.ScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Schedules to fetch.
     */
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Schedules.
     */
    cursor?: Prisma.ScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Schedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Schedules.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Schedules.
     */
    distinct?: Prisma.ScheduleScalarFieldEnum | Prisma.ScheduleScalarFieldEnum[];
};
/**
 * Schedule findMany
 */
export type ScheduleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which Schedules to fetch.
     */
    where?: Prisma.ScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Schedules to fetch.
     */
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Schedules.
     */
    cursor?: Prisma.ScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Schedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Schedules.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Schedules.
     */
    distinct?: Prisma.ScheduleScalarFieldEnum | Prisma.ScheduleScalarFieldEnum[];
};
/**
 * Schedule create
 */
export type ScheduleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * The data needed to create a Schedule.
     */
    data: Prisma.XOR<Prisma.ScheduleCreateInput, Prisma.ScheduleUncheckedCreateInput>;
};
/**
 * Schedule createMany
 */
export type ScheduleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Schedules.
     */
    data: Prisma.ScheduleCreateManyInput | Prisma.ScheduleCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Schedule createManyAndReturn
 */
export type ScheduleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * The data used to create many Schedules.
     */
    data: Prisma.ScheduleCreateManyInput | Prisma.ScheduleCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Schedule update
 */
export type ScheduleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * The data needed to update a Schedule.
     */
    data: Prisma.XOR<Prisma.ScheduleUpdateInput, Prisma.ScheduleUncheckedUpdateInput>;
    /**
     * Choose, which Schedule to update.
     */
    where: Prisma.ScheduleWhereUniqueInput;
};
/**
 * Schedule updateMany
 */
export type ScheduleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Schedules.
     */
    data: Prisma.XOR<Prisma.ScheduleUpdateManyMutationInput, Prisma.ScheduleUncheckedUpdateManyInput>;
    /**
     * Filter which Schedules to update
     */
    where?: Prisma.ScheduleWhereInput;
    /**
     * Limit how many Schedules to update.
     */
    limit?: number;
};
/**
 * Schedule updateManyAndReturn
 */
export type ScheduleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * The data used to update Schedules.
     */
    data: Prisma.XOR<Prisma.ScheduleUpdateManyMutationInput, Prisma.ScheduleUncheckedUpdateManyInput>;
    /**
     * Filter which Schedules to update
     */
    where?: Prisma.ScheduleWhereInput;
    /**
     * Limit how many Schedules to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Schedule upsert
 */
export type ScheduleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * The filter to search for the Schedule to update in case it exists.
     */
    where: Prisma.ScheduleWhereUniqueInput;
    /**
     * In case the Schedule found by the `where` argument doesn't exist, create a new Schedule with this data.
     */
    create: Prisma.XOR<Prisma.ScheduleCreateInput, Prisma.ScheduleUncheckedCreateInput>;
    /**
     * In case the Schedule was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ScheduleUpdateInput, Prisma.ScheduleUncheckedUpdateInput>;
};
/**
 * Schedule delete
 */
export type ScheduleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    /**
     * Filter which Schedule to delete.
     */
    where: Prisma.ScheduleWhereUniqueInput;
};
/**
 * Schedule deleteMany
 */
export type ScheduleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Schedules to delete
     */
    where?: Prisma.ScheduleWhereInput;
    /**
     * Limit how many Schedules to delete.
     */
    limit?: number;
};
/**
 * Schedule.category
 */
export type Schedule$categoryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: Prisma.CategorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Category
     */
    omit?: Prisma.CategoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CategoryInclude<ExtArgs> | null;
    where?: Prisma.CategoryWhereInput;
};
/**
 * Schedule without action
 */
export type ScheduleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Schedule
     */
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Schedule
     */
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
};
//# sourceMappingURL=Schedule.d.ts.map