import { AnalystService } from './analyst.service';
import { Analyst } from './schemas/analyst.schema';
export declare class AnalystController {
    private readonly analystService;
    constructor(analystService: AnalystService);
    findAll(): Promise<Analyst[]>;
    findOne(id: string): Promise<Analyst>;
    create(analystData: Partial<Analyst>): Promise<Analyst>;
    update(id: string, analystData: Partial<Analyst>): Promise<Analyst>;
    remove(id: string): Promise<void>;
}
