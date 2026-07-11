import { NewsService } from './news.service';
export declare class NewsController {
    private readonly newsService;
    constructor(newsService: NewsService);
    findAll(query: any): Promise<{
        data: import("./news.schema").News[];
        total: number;
        pages: number;
    }>;
    findOne(id: string): Promise<import("./news.schema").News>;
    create(createNewsDto: any): Promise<import("./news.schema").News>;
    update(id: string, updateNewsDto: any): Promise<import("./news.schema").News>;
    delete(id: string): Promise<any>;
}
