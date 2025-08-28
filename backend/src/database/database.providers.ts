// backend/src/database/database.providers.ts
import { Connection } from 'mongoose';

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    useFactory: (): Promise<typeof import('mongoose')> =>
      import('mongoose').then((mongoose) => {
        const uri = process.env.MONGODB_URI || 
          'mongodb://admin:password123@localhost:27017/wo_tracker?authSource=admin';
        
        return mongoose.connect(uri, {
          // Opciones de conexión para producción
          maxPoolSize: 10,
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
          family: 4, // Use IPv4, skip trying IPv6
        });
      }),
  },
];

// Constantes de base de datos
export const DATABASE_CONSTANTS = {
  WO_COLLECTION: 'workorders',
  USER_COLLECTION: 'users', // Para futuras implementaciones
  AUDIT_COLLECTION: 'audit_logs', // Para futuras implementaciones
} as const;