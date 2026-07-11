import { DogService } from './dog.service';
export declare class DogController {
    private readonly dogService;
    constructor(dogService: DogService);
    findAll(query: any): Promise<import("./dog.schema").Dog[]>;
    findOne(id: string): Promise<import("./dog.schema").Dog>;
    create(createDogDto: any): Promise<import("./dog.schema").Dog>;
    update(id: string, updateDogDto: any): Promise<import("./dog.schema").Dog>;
    toggleVisibility(id: string): Promise<import("./dog.schema").Dog>;
    delete(id: string): Promise<any>;
}
