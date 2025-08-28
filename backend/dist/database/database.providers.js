"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DATABASE_CONSTANTS = exports.databaseProviders = void 0;
exports.databaseProviders = [
    {
        provide: 'DATABASE_CONNECTION',
        useFactory: () => Promise.resolve().then(() => require('mongoose')).then((mongoose) => {
            const uri = process.env.MONGODB_URI ||
                'mongodb://admin:password123@localhost:27017/wo_tracker?authSource=admin';
            return mongoose.connect(uri, {
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
                family: 4,
            });
        }),
    },
];
exports.DATABASE_CONSTANTS = {
    WO_COLLECTION: 'workorders',
    USER_COLLECTION: 'users',
    AUDIT_COLLECTION: 'audit_logs',
};
//# sourceMappingURL=database.providers.js.map