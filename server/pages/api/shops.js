import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Shop";

export default async function handle(req, res) {
  // if authenticated connect to MongoDB
  await mongooseConnect();

  const { method } = req;

  if (method === "POST") {
    const { title, slug, images, description, afilink, price, tags, status } =
      req.body;

    const blogDoc = await Product.create({
      title, slug, images, description, afilink, price, tags, status
    })
    res.json(blogDoc);
  }

  if (method === "GET") {
    if (req.query?.id) {
      res.json(await Product.findById(req.query.id));
    } else {
      res.json((await Product.find()).reverse());
    }
  }
  if (method === "PUT") {
    const {
      _id,
      title, slug, images, description, afilink, price, tags, status
    } = req.body;

    await Product.updateOne(
      { _id },
      {
        title, slug, images, description, afilink, price, tags, status
      }
    );
    res.json(true);
  }
  if (method === "DELETE") {
    if (req.query?.id) {
      await Product.deleteOne({ _id: req.query?.id });
      res.json(true);
    }
  }
}
