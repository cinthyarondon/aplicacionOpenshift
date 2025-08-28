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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WoSchema = exports.Wo = exports.Comment = exports.ReviewStatus = exports.ClusterType = void 0;
const mongoose_1 = require("@nestjs/mongoose");
var ClusterType;
(function (ClusterType) {
    ClusterType["OPENSHIFT_ARO"] = "OpenShift ARO";
    ClusterType["ON_PREMISE"] = "On-Premise";
})(ClusterType || (exports.ClusterType = ClusterType = {}));
var ReviewStatus;
(function (ReviewStatus) {
    ReviewStatus["EN_CURSO"] = "En curso";
    ReviewStatus["PENDIENTE"] = "Pendiente";
    ReviewStatus["FINALIZADO"] = "Finalizado";
    ReviewStatus["CANCELADO"] = "Cancelado";
})(ReviewStatus || (exports.ReviewStatus = ReviewStatus = {}));
let Comment = class Comment {
};
exports.Comment = Comment;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Comment.prototype, "text", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Comment.prototype, "author", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: Date.now }),
    __metadata("design:type", Date)
], Comment.prototype, "createdAt", void 0);
exports.Comment = Comment = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], Comment);
const CommentSchema = mongoose_1.SchemaFactory.createForClass(Comment);
let Wo = class Wo {
};
exports.Wo = Wo;
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ClusterType }),
    __metadata("design:type", String)
], Wo.prototype, "cluster", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Wo.prototype, "wo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Wo.prototype, "microservice", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Wo.prototype, "namespace", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Wo.prototype, "repositoryLink", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Wo.prototype, "pullRequestId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [CommentSchema], default: [] }),
    __metadata("design:type", Array)
], Wo.prototype, "comments", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Wo.prototype, "analystName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ReviewStatus, default: ReviewStatus.PENDIENTE }),
    __metadata("design:type", String)
], Wo.prototype, "reviewStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '' }),
    __metadata("design:type", String)
], Wo.prototype, "change", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: Date.now }),
    __metadata("design:type", Date)
], Wo.prototype, "createdAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: Date.now }),
    __metadata("design:type", Date)
], Wo.prototype, "updatedAt", void 0);
exports.Wo = Wo = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Wo);
exports.WoSchema = mongoose_1.SchemaFactory.createForClass(Wo);
//# sourceMappingURL=wo.schema.js.map