declare const _default: (() => {
    uri: string;
    options: {
        maxPoolSize: number;
        serverSelectionTimeoutMS: number;
        socketTimeoutMS: number;
        family: number;
        retryWrites: boolean;
        w: string;
    };
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    uri: string;
    options: {
        maxPoolSize: number;
        serverSelectionTimeoutMS: number;
        socketTimeoutMS: number;
        family: number;
        retryWrites: boolean;
        w: string;
    };
}>;
export default _default;
export declare const DATABASE_INDEXES: {
    collection: string;
    indexes: ({
        keys: {
            wo: number;
            reviewStatus?: undefined;
            analystName?: undefined;
            cluster?: undefined;
            createdAt?: undefined;
            microservice?: undefined;
            namespace?: undefined;
        };
        options: {
            unique: boolean;
        };
    } | {
        keys: {
            reviewStatus: number;
            wo?: undefined;
            analystName?: undefined;
            cluster?: undefined;
            createdAt?: undefined;
            microservice?: undefined;
            namespace?: undefined;
        };
        options?: undefined;
    } | {
        keys: {
            analystName: number;
            wo?: undefined;
            reviewStatus?: undefined;
            cluster?: undefined;
            createdAt?: undefined;
            microservice?: undefined;
            namespace?: undefined;
        };
        options?: undefined;
    } | {
        keys: {
            cluster: number;
            wo?: undefined;
            reviewStatus?: undefined;
            analystName?: undefined;
            createdAt?: undefined;
            microservice?: undefined;
            namespace?: undefined;
        };
        options?: undefined;
    } | {
        keys: {
            createdAt: number;
            wo?: undefined;
            reviewStatus?: undefined;
            analystName?: undefined;
            cluster?: undefined;
            microservice?: undefined;
            namespace?: undefined;
        };
        options?: undefined;
    } | {
        keys: {
            microservice: string;
            namespace: string;
            wo: string;
            reviewStatus?: undefined;
            analystName?: undefined;
            cluster?: undefined;
            createdAt?: undefined;
        };
        options?: undefined;
    })[];
}[];
export declare const createIndexes: (connection: any) => Promise<void>;
