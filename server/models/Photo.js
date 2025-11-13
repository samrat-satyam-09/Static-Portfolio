const { Schema, models, model } = require("mongoose");

const PhotosSchema = new Schema(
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
  },
  {
    timestamps: true,
  }
);

export const Photos = models.Photos || model("Photos", PhotosSchema, "photos");
