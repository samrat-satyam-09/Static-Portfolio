const { Schema, models, model } = require("mongoose");

const BlogSchema = new Schema(
	{
		title: { type: String },
		slug: { type: String, require: true },
		images: [
    {
      url: { type: String, required: true },
      public_id: { type: String, required: true },
      chosen: { type: Boolean, default: false },
      selected: { type: Boolean, default: false },
    }
  ],
		description: { type: String },
		blogcategory: [{ type: String }],
		tags: [{ type: String }],
		status: { type: String },
		comments: [{ type: Schema.Types.ObjectId, ref: "Comment" }],
	},
	{
		timestamps: true,
	}
);

export const Blog = models.Blog || model("Blog", BlogSchema, "blogs");
