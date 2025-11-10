import mongoose from "mongoose";
declare const Pin: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    description: string;
    media: string;
    width: number;
    height: number;
    tags: string[];
    link?: string | null;
    board?: any;
    user_id?: mongoose.Types.ObjectId | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    description: string;
    media: string;
    width: number;
    height: number;
    tags: string[];
    link?: string | null;
    board?: any;
    user_id?: mongoose.Types.ObjectId | null;
}, {}, {
    timestamps: true;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    description: string;
    media: string;
    width: number;
    height: number;
    tags: string[];
    link?: string | null;
    board?: any;
    user_id?: mongoose.Types.ObjectId | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    description: string;
    media: string;
    width: number;
    height: number;
    tags: string[];
    link?: string | null;
    board?: any;
    user_id?: mongoose.Types.ObjectId | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    description: string;
    media: string;
    width: number;
    height: number;
    tags: string[];
    link?: string | null;
    board?: any;
    user_id?: mongoose.Types.ObjectId | null;
}>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    description: string;
    media: string;
    width: number;
    height: number;
    tags: string[];
    link?: string | null;
    board?: any;
    user_id?: mongoose.Types.ObjectId | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export default Pin;
//# sourceMappingURL=pin.d.ts.map