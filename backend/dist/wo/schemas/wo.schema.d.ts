import { Document } from 'mongoose';
export type WoDocument = Wo & Document;
export declare enum ClusterType {
    OPENSHIFT_ARO = "OpenShift ARO",
    ON_PREMISE = "On-Premise"
}
export declare enum ReviewStatus {
    EN_CURSO = "En curso",
    PENDIENTE = "Pendiente",
    FINALIZADO = "Finalizado",
    CANCELADO = "Cancelado"
}
export declare class Comment {
    text: string;
    author: string;
    createdAt: Date;
}
export declare class Wo {
    cluster: ClusterType;
    wo: string;
    microservice: string;
    namespace: string;
    repositoryLink: string;
    pullRequestId: string;
    comments: Comment[];
    analystName: string;
    reviewStatus: ReviewStatus;
    change: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const WoSchema: import("mongoose").Schema<Wo, import("mongoose").Model<Wo, any, any, any, Document<unknown, any, Wo> & Wo & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Wo, Document<unknown, {}, import("mongoose").FlatRecord<Wo>> & import("mongoose").FlatRecord<Wo> & {
    _id: import("mongoose").Types.ObjectId;
}>;
