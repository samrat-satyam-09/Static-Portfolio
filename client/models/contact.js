const { Schema, models, model } = require("mongoose");

const ContactSchema = new Schema(
  {
    name: { type: String, require: true },
    lastName: { type: String },
    email: { type: String, require: true },
    company: { type: String },
    phone: { type: String },
    address: { type: String },
    country: { type: String },
    price: { type: String },
    description: { type: String },
    project: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

export const Contact = models.Contact || model("Contact", ContactSchema, "contacts");
