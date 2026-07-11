import { Model } from 'mongoose';
import { Dog, DogDocument } from './dog.schema';
export declare class DogService {
    private dogModel;
    constructor(dogModel: Model<DogDocument>);
    findAll(query?: any): Promise<Dog[]>;
    findOne(id: string): Promise<Dog>;
    create(createDogDto: any): Promise<Dog>;
    update(id: string, updateDogDto: any): Promise<Dog>;
    delete(id: string): Promise<any>;
    toggleVisibility(id: string): Promise<Dog>;
}
