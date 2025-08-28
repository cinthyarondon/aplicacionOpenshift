"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createIndexes = exports.DATABASE_INDEXES = void 0;
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('database', () => ({
    uri: process.env.MONGODB_URI ||
        'mongodb://admin:password123@localhost:27017/wo_tracker?authSource=admin',
    options: {
        maxPoolSize: parseInt(process.env.DB_MAX_POOL_SIZE) || 10,
        serverSelectionTimeoutMS: parseInt(process.env.DB_SERVER_SELECTION_TIMEOUT) || 5000,
        socketTimeoutMS: parseInt(process.env.DB_SOCKET_TIMEOUT) || 45000,
        family: 4,
        retryWrites: true,
        w: 'majority',
    },
}));
exports.DATABASE_INDEXES = [
    {
        collection: 'workorders',
        indexes: [
            { keys: { wo: 1 }, options: { unique: true } },
            { keys: { reviewStatus: 1 } },
            { keys: { analystName: 1 } },
            { keys: { cluster: 1 } },
            { keys: { createdAt: -1 } },
            { keys: { microservice: 'text', namespace: 'text', wo: 'text' } },
        ],
    },
];
const createIndexes = async (connection) => {
    for (const collectionConfig of exports.DATABASE_INDEXES) {
        const collection = connection.db.collection(collectionConfig.collection);
        for (const index of collectionConfig.indexes) {
            try {
                await collection.createIndex(index.keys, index.options || {});
                console.log(`✅ Created index for ${collectionConfig.collection}:`, index.keys);
            }
            catch (error) {
                console.error(`❌ Failed to create index for ${collectionConfig.collection}:`, error.message);
            }
        }
    }
};
exports.createIndexes = createIndexes;
//# sourceMappingURL=database.config.js.map