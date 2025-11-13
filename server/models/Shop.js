const { Schema, models, model } = require("mongoose");

const productSchema = new Schema(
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
    tags: [{ type: String }],
    afilink: { type: String },
    price: { type: Number },
    status: { type: String },
  },
  {
    timestamps: true,
  }
);

export const Product = models.Product || model("Product", productSchema, "products");
