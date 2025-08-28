import { Document } from 'mongoose';
export type AnalystDocument = Analyst & Document;
export declare class Analyst {
    name: string;
    active: boolean;
    order: number;
    email?: string;
    department?: string;
}
export declare const AnalystSchema: import("mongoose").Schema<Analyst, import("mongoose").Model<Analyst, any, any, any, Document<unknown, any, Analyst> & Analyst & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Analyst, Document<unknown, {}, import("mongoose").FlatRecord<Analyst>> & import("mongoose").FlatRecord<Analyst> & {
    _id: import("mongoose").Types.ObjectId;
}>;
