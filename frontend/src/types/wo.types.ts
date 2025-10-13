// src/types/wo.types.ts
export enum ClusterType {
  OPENSHIFT_ARO = 'OpenShift ARO',
  ON_PREMISE = 'On-Premise',
}

export enum ReviewStatus {
  EN_CURSO = 'En curso',
  PENDIENTE = 'Pendiente',
  FINALIZADO = 'Finalizado',
  CANCELADO = 'Cancelado',
}

export interface Comment {
  text: string;
  author: string;
  createdAt: string;
}

export interface WO {
  _id: string;
  cluster: ClusterType;
  wo: string;
  microservice: string;
  namespace: string;
  repositoryLink: string;
  pullRequestId: string;
  comments: Comment[];
  analystName: string;
  reviewStatus: ReviewStatus;
  change?: string;
  requirement: string;
  release?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateWORequest {
  cluster: ClusterType;
  wo: string;
  microservice: string;
  namespace: string;
  repositoryLink: string;
  pullRequestId: string;
  analystName: string;
  reviewStatus: ReviewStatus;
  change?: string;
  requirement: string;
  release?: string;
}

export interface UpdateWORequest extends Partial<CreateWORequest> {}

export interface AddCommentRequest {
  text: string;
  author: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface FilterParams {
  page?: number;
  limit?: number;
  cluster?: string;
  reviewStatus?: string;
  analystName?: string;
  search?: string;
}

export interface Stats {
  total: number;
  byStatus: Array<{
    _id: ReviewStatus;
    count: number;
  }>;
}

export interface Approver {
  id: number;
  name: string;
  active: boolean;
}