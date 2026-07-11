import { Document } from 'mongoose';
export type DogDocument = Dog & Document;
export declare class LocationDetails {
    lat: number;
    lng: number;
    name: string;
    visible: boolean;
}
export declare const LocationDetailsSchema: import("mongoose").Schema<LocationDetails, import("mongoose").Model<LocationDetails, any, any, any, any, any, LocationDetails>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, LocationDetails, Document<unknown, {}, LocationDetails, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<LocationDetails & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    lat?: import("mongoose").SchemaDefinitionProperty<number, LocationDetails, Document<unknown, {}, LocationDetails, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LocationDetails & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lng?: import("mongoose").SchemaDefinitionProperty<number, LocationDetails, Document<unknown, {}, LocationDetails, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LocationDetails & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, LocationDetails, Document<unknown, {}, LocationDetails, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LocationDetails & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    visible?: import("mongoose").SchemaDefinitionProperty<boolean, LocationDetails, Document<unknown, {}, LocationDetails, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<LocationDetails & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, LocationDetails>;
export declare class Dog {
    name: string;
    breed: string;
    gender: string;
    vaccinated: boolean;
    status: string;
    personality: string;
    description: string;
    image: string;
    location: LocationDetails;
}
export declare const DogSchema: import("mongoose").Schema<Dog, import("mongoose").Model<Dog, any, any, any, any, any, Dog>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Dog, Document<unknown, {}, Dog, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    breed?: import("mongoose").SchemaDefinitionProperty<string, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    gender?: import("mongoose").SchemaDefinitionProperty<string, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    vaccinated?: import("mongoose").SchemaDefinitionProperty<boolean, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    personality?: import("mongoose").SchemaDefinitionProperty<string, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    image?: import("mongoose").SchemaDefinitionProperty<string, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    location?: import("mongoose").SchemaDefinitionProperty<LocationDetails, Dog, Document<unknown, {}, Dog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Dog & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Dog>;
