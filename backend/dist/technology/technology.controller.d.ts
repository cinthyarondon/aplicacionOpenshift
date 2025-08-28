import { TechnologyService } from './technology.service';
import { Technology } from './schemas/technology.schema';
export declare class TechnologyController {
    private readonly technologyService;
    constructor(technologyService: TechnologyService);
    findAll(): Promise<Technology[]>;
    findOne(id: string): Promise<Technology>;
    create(technologyData: Partial<Technology>): Promise<Technology>;
    update(id: string, technologyData: Partial<Technology>): Promise<Technology>;
    remove(id: string): Promise<void>;
}
