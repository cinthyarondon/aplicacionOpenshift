import { Document } from 'mongoose';
export type StatusDocument = Status & Document;
export declare class Status {
    name: string;
    color: string;
    backgroundColor: string;
    active: boolean;
    order: number;
    description?: string;
}
export declare const StatusSchema: import("mongoose").Schema<Status, import("mongoose").Model<Status, any, any, any, Document<unknown, any, Status> & Status & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Status, Document<unknown, {}, import("mongoose").FlatRecord<Status>> & import("mongoose").FlatRecord<Status> & {
    _id: import("mongoose").Types.ObjectId;
}>;
