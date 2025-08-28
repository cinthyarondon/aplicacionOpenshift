"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WoService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const wo_schema_1 = require("./schemas/wo.schema");
let WoService = class WoService {
    constructor(woModel) {
        this.woModel = woModel;
    }
    async create(createWoDto) {
        const createdWo = new this.woModel(createWoDto);
        return createdWo.save();
    }
    async findAll(query) {
        const { page = 1, limit = 10, cluster, reviewStatus, analystName, search, } = query;
        const filter = {};
        if (cluster)
            filter.cluster = cluster;
        if (reviewStatus)
            filter.reviewStatus = reviewStatus;
        if (analystName)
            filter.analystName = { $regex: analystName, $options: 'i' };
        if (search) {
            filter.$or = [
                { wo: { $regex: search, $options: 'i' } },
                { microservice: { $regex: search, $options: 'i' } },
                { namespace: { $regex: search, $options: 'i' } },
                { analystName: { $regex: search, $options: 'i' } },
            ];
        }
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.woModel
                .find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .exec(),
            this.woModel.countDocuments(filter).exec(),
        ]);
        const totalPages = Math.ceil(total / limit);
        return {
            data,
            total,
            page,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        };
    }
    async findOne(id) {
        const wo = await this.woModel.findById(id).exec();
        if (!wo) {
            throw new common_1.NotFoundException(`WO with ID "${id}" not found`);
        }
        return wo;
    }
    async update(id, updateWoDto) {
        const updatedWo = await this.woModel
            .findByIdAndUpdate(id, updateWoDto, { new: true })
            .exec();
        if (!updatedWo) {
            throw new common_1.NotFoundException(`WO with ID "${id}" not found`);
        }
        return updatedWo;
    }
    async remove(id) {
        const result = await this.woModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`WO with ID "${id}" not found`);
        }
    }
    async addComment(id, addCommentDto) {
        const comment = {
            ...addCommentDto,
            createdAt: new Date(),
        };
        const updatedWo = await this.woModel
            .findByIdAndUpdate(id, { $push: { comments: comment } }, { new: true })
            .exec();
        if (!updatedWo) {
            throw new common_1.NotFoundException(`WO with ID "${id}" not found`);
        }
        return updatedWo;
    }
    async getStats() {
        const stats = await this.woModel.aggregate([
            {
                $group: {
                    _id: '$reviewStatus',
                    count: { $sum: 1 },
                },
            },
        ]);
        const total = await this.woModel.countDocuments();
        return {
            total,
            byStatus: stats,
        };
    }
};
exports.WoService = WoService;
exports.WoService = WoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(wo_schema_1.Wo.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], WoService);
//# sourceMappingURL=wo.service.js.map