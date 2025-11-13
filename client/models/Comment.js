const { Schema, models, model } = require("mongoose");

const CommentSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String },
    title: { type: String },
    contentpare: { type: String },
    createdAt: { type: Date, default: Date.now },
    mainComment: { type: Boolean },
    blog: { type: Schema.Types.ObjectId, ref: "Blog", required: true },
    parent: { type: Schema.Types.ObjectId, ref: "Comment" },  // Refrence to parent comment
    children: { type: Schema.Types.ObjectId, ref: "Comment" }, // Array of child comment
    parentName: { type: String }
  },
  {
    timestamps: true,
  }
);

export const Comment = models.Comment || model("Comment", CommentSchema, "comments");
