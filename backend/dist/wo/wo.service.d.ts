import { Model } from 'mongoose';
import { Wo, WoDocument } from './schemas/wo.schema';
import { CreateWoDto } from './dto/create-wo.dto';
import { UpdateWoDto } from './dto/update-wo.dto';
import { AddCommentDto } from './dto/add-comment.dto';
export interface PaginationQuery {
    page?: number;
    limit?: number;
    cluster?: string;
    reviewStatus?: string;
    analystName?: string;
    search?: string;
}
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}
export declare class WoService {
    private woModel;
    constructor(woModel: Model<WoDocument>);
    create(createWoDto: CreateWoDto): Promise<Wo>;
    findAll(query: PaginationQuery): Promise<PaginatedResponse<Wo>>;
    findOne(id: string): Promise<Wo>;
    update(id: string, updateWoDto: UpdateWoDto): Promise<Wo>;
    remove(id: string): Promise<void>;
    addComment(id: string, addCommentDto: AddCommentDto): Promise<Wo>;
    getStats(): Promise<any>;
}
