import { AboutService } from './about.service';
export declare class AboutController {
    private readonly aboutService;
    constructor(aboutService: AboutService);
    getAbout(): Promise<import("./about.schema").About>;
    updateAbout(updateAboutDto: any): Promise<import("./about.schema").About>;
}
