import { ClusterType } from '../schemas/wo.schema';
export declare class CreateCommentDto {
    text: string;
    author: string;
}
export declare class CreateWoDto {
    cluster: ClusterType;
    wo: string;
    microservice: string;
    namespace: string;
    repositoryLink: string;
    technology: string;
    pullRequestId: string;
    comments?: CreateCommentDto[];
    analystName: string;
    reviewStatus: string;
    change?: string;
}
