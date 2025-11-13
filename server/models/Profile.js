const { Schema, models, model } = require("mongoose");

const ProfileSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  {
    timestamps: true,
  }
);

export const Profile = models.Profile || model("Profile", ProfileSchema, "admin");
