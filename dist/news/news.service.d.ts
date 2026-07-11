import { Model } from 'mongoose';
import { News, NewsDocument } from './news.schema';
export declare class NewsService {
    private newsModel;
    constructor(newsModel: Model<NewsDocument>);
    findAll(query?: any): Promise<{
        data: News[];
        total: number;
        pages: number;
    }>;
    findOne(id: string): Promise<News>;
    create(createNewsDto: any): Promise<News>;
    update(id: string, updateNewsDto: any): Promise<News>;
    delete(id: string): Promise<any>;
}
