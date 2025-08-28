export declare const databaseProviders: {
    provide: string;
    useFactory: () => Promise<typeof import("mongoose")>;
}[];
export declare const DATABASE_CONSTANTS: {
    readonly WO_COLLECTION: "workorders";
    readonly USER_COLLECTION: "users";
    readonly AUDIT_COLLECTION: "audit_logs";
};
