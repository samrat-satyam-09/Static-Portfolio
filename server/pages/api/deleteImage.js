import { mongooseConnect } from "@/lib/mongoose";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export default async function handle(req, res) {

  await mongooseConnect();

  if (req.method === "POST") {
    try {
      const { public_id } = req.body;
      if (!public_id) {
        return res.status(400).json({ error: "Missing public_id" });
      }

      // Delete from Cloudinary
      const result = await cloudinary.uploader.destroy(public_id);

      if (result.result === "ok") {
        res.status(200).json({ success: true, message: "Image deleted from Cloudinary" });
      } else {
        res.status(400).json({ success: false, message: "Failed to delete image" });
      }
    } catch (error) {
      console.error("Cloudinary deletion error:", error);
      res.status(500).json({ error: "Error deleting image from Cloudinary" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
