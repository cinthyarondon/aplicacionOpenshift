// backend/src/database/database.config.ts
import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  uri: process.env.MONGODB_URI || 
    'mongodb://admin:password123@localhost:27017/wo_tracker?authSource=admin',
  options: {
    maxPoolSize: parseInt(process.env.DB_MAX_POOL_SIZE) || 10,
    serverSelectionTimeoutMS: parseInt(process.env.DB_SERVER_SELECTION_TIMEOUT) || 5000,
    socketTimeoutMS: parseInt(process.env.DB_SOCKET_TIMEOUT) || 45000,
    family: 4, // Use IPv4, skip trying IPv6
    retryWrites: true,
    w: 'majority',
  },
}));

// Configuración de índices para optimización
export const DATABASE_INDEXES = [
  // Índices para la colección workorders
  {
    collection: 'workorders',
    indexes: [
      { keys: { wo: 1 }, options: { unique: true } },
      { keys: { reviewStatus: 1 } },
      { keys: { analystName: 1 } },
      { keys: { cluster: 1 } },
      { keys: { createdAt: -1 } },
      { keys: { microservice: 'text', namespace: 'text', wo: 'text' } }, // Para búsqueda de texto
    ],
  },
];

// Función para crear índices
export const createIndexes = async (connection: any) => {
  for (const collectionConfig of DATABASE_INDEXES) {
    const collection = connection.db.collection(collectionConfig.collection);
    
    for (const index of collectionConfig.indexes) {
      try {
        await collection.createIndex(index.keys, index.options || {});
        console.log(`✅ Created index for ${collectionConfig.collection}:`, index.keys);
      } catch (error) {
        console.error(`❌ Failed to create index for ${collectionConfig.collection}:`, error.message);
      }
    }
  }
};