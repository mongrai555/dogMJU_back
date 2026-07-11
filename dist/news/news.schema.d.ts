import { Document } from 'mongoose';
export type NewsDocument = News & Document;
export declare class News {
    title: string;
    content: string;
    image: string;
    category: string;
    date: Date;
    views: number;
}
export declare const NewsSchema: import("mongoose").Schema<News, import("mongoose").Model<News, any, any, any, any, any, News>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, News, Document<unknown, {}, News, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<News & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    title?: import("mongoose").SchemaDefinitionProperty<string, News, Document<unknown, {}, News, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<News & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    content?: import("mongoose").SchemaDefinitionProperty<string, News, Document<unknown, {}, News, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<News & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    image?: import("mongoose").SchemaDefinitionProperty<string, News, Document<unknown, {}, News, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<News & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, News, Document<unknown, {}, News, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<News & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, News, Document<unknown, {}, News, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<News & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    views?: import("mongoose").SchemaDefinitionProperty<number, News, Document<unknown, {}, News, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<News & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, News>;
