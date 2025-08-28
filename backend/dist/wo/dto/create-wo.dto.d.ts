import { ClusterType, ReviewStatus } from '../schemas/wo.schema';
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
    pullRequestId: string;
    comments?: CreateCommentDto[];
    analystName: string;
    reviewStatus: ReviewStatus;
    change?: string;
}
