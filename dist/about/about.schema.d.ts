import { Document } from 'mongoose';
export type AboutDocument = About & Document;
export declare class TeamMember {
    name: string;
    role: string;
    studentId: string;
    image: string;
}
export declare const TeamMemberSchema: import("mongoose").Schema<TeamMember, import("mongoose").Model<TeamMember, any, any, any, any, any, TeamMember>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, TeamMember, Document<unknown, {}, TeamMember, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<TeamMember & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: import("mongoose").SchemaDefinitionProperty<string, TeamMember, Document<unknown, {}, TeamMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TeamMember & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    role?: import("mongoose").SchemaDefinitionProperty<string, TeamMember, Document<unknown, {}, TeamMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TeamMember & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    studentId?: import("mongoose").SchemaDefinitionProperty<string, TeamMember, Document<unknown, {}, TeamMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TeamMember & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    image?: import("mongoose").SchemaDefinitionProperty<string, TeamMember, Document<unknown, {}, TeamMember, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TeamMember & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, TeamMember>;
export declare class About {
    description: string;
    teamMembers: TeamMember[];
}
export declare const AboutSchema: import("mongoose").Schema<About, import("mongoose").Model<About, any, any, any, any, any, About>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, About, Document<unknown, {}, About, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<About & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    description?: import("mongoose").SchemaDefinitionProperty<string, About, Document<unknown, {}, About, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<About & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    teamMembers?: import("mongoose").SchemaDefinitionProperty<TeamMember[], About, Document<unknown, {}, About, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<About & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, About>;
