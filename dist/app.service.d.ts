import { Model } from 'mongoose';
import { DogDocument } from './dog/dog.schema';
import { NewsDocument } from './news/news.schema';
import { AboutDocument } from './about/about.schema';
export declare class AppService {
    private dogModel;
    private newsModel;
    private aboutModel;
    constructor(dogModel: Model<DogDocument>, newsModel: Model<NewsDocument>, aboutModel: Model<AboutDocument>);
    getHello(): string;
    seed(): Promise<string>;
}
