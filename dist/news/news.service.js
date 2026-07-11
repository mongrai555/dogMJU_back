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
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const news_schema_1 = require("./news.schema");
let NewsService = class NewsService {
    newsModel;
    constructor(newsModel) {
        this.newsModel = newsModel;
    }
    async findAll(query) {
        const filter = {};
        const limit = query?.limit ? parseInt(query.limit) : 10;
        const page = query?.page ? parseInt(query.page) : 1;
        const skip = (page - 1) * limit;
        if (query) {
            if (query.category) {
                filter.category = query.category;
            }
            if (query.search) {
                const regex = new RegExp(query.search, 'i');
                filter.$or = [{ title: regex }, { content: regex }];
            }
        }
        const total = await this.newsModel.countDocuments(filter).exec();
        const data = await this.newsModel
            .find(filter)
            .sort({ date: -1 })
            .skip(skip)
            .limit(limit)
            .exec();
        return {
            data,
            total,
            pages: Math.ceil(total / limit),
        };
    }
    async findOne(id) {
        const news = await this.newsModel.findById(id).exec();
        if (!news) {
            throw new common_1.NotFoundException(`News with ID ${id} not found`);
        }
        news.views += 1;
        await news.save();
        return news;
    }
    async create(createNewsDto) {
        const newNews = new this.newsModel(createNewsDto);
        return newNews.save();
    }
    async update(id, updateNewsDto) {
        const updatedNews = await this.newsModel
            .findByIdAndUpdate(id, updateNewsDto, { new: true })
            .exec();
        if (!updatedNews) {
            throw new common_1.NotFoundException(`News with ID ${id} not found`);
        }
        return updatedNews;
    }
    async delete(id) {
        const result = await this.newsModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`News with ID ${id} not found`);
        }
        return { deleted: true };
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(news_schema_1.News.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], NewsService);
//# sourceMappingURL=news.service.js.map