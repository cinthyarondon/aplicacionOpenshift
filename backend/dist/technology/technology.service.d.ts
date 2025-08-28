import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { Technology, TechnologyDocument } from './schemas/technology.schema';
export declare class TechnologyService implements OnModuleInit {
    private technologyModel;
    constructor(technologyModel: Model<TechnologyDocument>);
    onModuleInit(): Promise<void>;
    private initializeDefaultTechnologies;
    findAll(): Promise<Technology[]>;
    findOne(id: string): Promise<Technology>;
    create(technologyData: Partial<Technology>): Promise<Technology>;
    update(id: string, technologyData: Partial<Technology>): Promise<Technology>;
    remove(id: string): Promise<void>;
}
