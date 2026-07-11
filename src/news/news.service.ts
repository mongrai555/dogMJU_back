import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { News, NewsDocument } from './news.schema';

@Injectable()
export class NewsService {
  constructor(@InjectModel(News.name) private newsModel: Model<NewsDocument>) {}

  async findAll(query?: any): Promise<{ data: News[]; total: number; pages: number }> {
    const filter: any = {};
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

  async findOne(id: string): Promise<News> {
    const news = await this.newsModel.findById(id).exec();
    if (!news) {
      throw new NotFoundException(`News with ID ${id} not found`);
    }
    // Increment view count
    news.views += 1;
    await news.save();
    return news;
  }

  async create(createNewsDto: any): Promise<News> {
    const newNews = new this.newsModel(createNewsDto);
    return newNews.save();
  }

  async update(id: string, updateNewsDto: any): Promise<News> {
    const updatedNews = await this.newsModel
      .findByIdAndUpdate(id, updateNewsDto, { new: true })
      .exec();
    if (!updatedNews) {
      throw new NotFoundException(`News with ID ${id} not found`);
    }
    return updatedNews;
  }

  async delete(id: string): Promise<any> {
    const result = await this.newsModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`News with ID ${id} not found`);
    }
    return { deleted: true };
  }
}
