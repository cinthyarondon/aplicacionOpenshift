import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { Analyst, AnalystDocument } from './schemas/analyst.schema';
export declare class AnalystService implements OnModuleInit {
    private analystModel;
    constructor(analystModel: Model<AnalystDocument>);
    onModuleInit(): Promise<void>;
    private initializeDefaultAnalysts;
    findAll(): Promise<Analyst[]>;
    findOne(id: string): Promise<Analyst>;
    create(analystData: Partial<Analyst>): Promise<Analyst>;
    update(id: string, analystData: Partial<Analyst>): Promise<Analyst>;
    remove(id: string): Promise<void>;
}
