export declare const TaskStatus: {
    readonly TODO: 'TODO';
    readonly IN_PROGRESS: 'IN_PROGRESS';
    readonly DONE: 'DONE';
    readonly MISSED: 'MISSED';
};
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];
export declare const Priority: {
    readonly LOW: 'LOW';
    readonly MEDIUM: 'MEDIUM';
    readonly HIGH: 'HIGH';
};
export type Priority = (typeof Priority)[keyof typeof Priority];
//# sourceMappingURL=enums.d.ts.map