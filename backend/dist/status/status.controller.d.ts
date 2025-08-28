import { StatusService } from './status.service';
import { Status } from './schemas/status.schema';
export declare class StatusController {
    private readonly statusService;
    constructor(statusService: StatusService);
    findAll(): Promise<Status[]>;
    findOne(id: string): Promise<Status>;
    create(statusData: Partial<Status>): Promise<Status>;
    update(id: string, statusData: Partial<Status>): Promise<Status>;
    remove(id: string): Promise<void>;
}
