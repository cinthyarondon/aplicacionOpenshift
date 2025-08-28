import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { Status, StatusDocument } from './schemas/status.schema';
export declare class StatusService implements OnModuleInit {
    private statusModel;
    constructor(statusModel: Model<StatusDocument>);
    onModuleInit(): Promise<void>;
    private initializeDefaultStatuses;
    findAll(): Promise<Status[]>;
    findOne(id: string): Promise<Status>;
    create(statusData: Partial<Status>): Promise<Status>;
    update(id: string, statusData: Partial<Status>): Promise<Status>;
    remove(id: string): Promise<void>;
}
