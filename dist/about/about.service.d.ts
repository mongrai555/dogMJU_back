import { Model } from 'mongoose';
import { About, AboutDocument } from './about.schema';
export declare class AboutService {
    private aboutModel;
    constructor(aboutModel: Model<AboutDocument>);
    getAbout(): Promise<About>;
    updateAbout(updateAboutDto: any): Promise<About>;
}
