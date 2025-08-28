import { Document } from 'mongoose';
export type TechnologyDocument = Technology & Document;
export declare class Technology {
    name: string;
    active: boolean;
    order: number;
    description?: string;
}
export declare const TechnologySchema: import("mongoose").Schema<Technology, import("mongoose").Model<Technology, any, any, any, Document<unknown, any, Technology> & Technology & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Technology, Document<unknown, {}, import("mongoose").FlatRecord<Technology>> & import("mongoose").FlatRecord<Technology> & {
    _id: import("mongoose").Types.ObjectId;
}>;
