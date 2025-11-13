import { mongooseConnect } from "@/lib/mongoose";
import { Photos } from "@/models/Photo";


export default async function handle(req, res) {

  // if authenticated, then connect to the MongoDB
  await mongooseConnect();

  const { method } = req;

  if (method === "GET") {
    if (req.query?.id) {
      // fetch a single project by id
      const photos = await Photos.findById(req.query?.id);
      res.json(photos);
    } else {
      const photos = await Photos.find();
      res.json(photos.reverse());
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }

}
