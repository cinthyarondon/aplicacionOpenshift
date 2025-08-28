import { WoService, PaginationQuery } from './wo.service';
import { CreateWoDto } from './dto/create-wo.dto';
import { UpdateWoDto } from './dto/update-wo.dto';
import { AddCommentDto } from './dto/add-comment.dto';
export declare class WoController {
    private readonly woService;
    constructor(woService: WoService);
    create(createWoDto: CreateWoDto): Promise<import("./schemas/wo.schema").Wo>;
    findAll(query: PaginationQuery): Promise<import("./wo.service").PaginatedResponse<import("./schemas/wo.schema").Wo>>;
    getStats(): Promise<any>;
    findOne(id: string): Promise<import("./schemas/wo.schema").Wo>;
    update(id: string, updateWoDto: UpdateWoDto): Promise<import("./schemas/wo.schema").Wo>;
    remove(id: string): Promise<void>;
    addComment(id: string, addCommentDto: AddCommentDto): Promise<import("./schemas/wo.schema").Wo>;
}
