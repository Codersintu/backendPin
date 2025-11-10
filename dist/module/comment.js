import mongoose, { Schema } from "mongoose";
const commentSchema = new mongoose.Schema({
    description: { type: String, required: true },
    pin: { type: Schema.Types.ObjectId, ref: "Pin", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
const Comment = mongoose.model("Comment", commentSchema);
export default Comment;
//# sourceMappingURL=comment.js.map