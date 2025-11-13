const { Schema, models, model } = require("mongoose");

const projectSchema = new Schema(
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
    client: { type: String },
    projectcategory: [{ type: String }],
    tags: [{ type: String }],
    livepreview: { type: String },
    status: { type: String },
  },
  {
    timestamps: true,
  }
);

export const Project = models.Project || model("Project", projectSchema, "projects");
