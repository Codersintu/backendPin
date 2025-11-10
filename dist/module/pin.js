import mongoose, { Schema } from "mongoose";
const pinSchema = new mongoose.Schema({
    media: { type: String, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    link: { type: String },
    board: {},
    tags: { type: [String], },
    user_id: { type: Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });
const Pin = mongoose.model("Pin", pinSchema);
export default Pin;
//# sourceMappingURL=pin.js.map