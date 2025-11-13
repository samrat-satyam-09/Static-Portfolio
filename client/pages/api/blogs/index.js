import { mongooseConnect } from "@/lib/mongoose";
import { Blog } from "@/models/Blog";

export default async function handle(req, res) {

  // If authenticated, connect to mongoDB
  await mongooseConnect();

  const { method } = req;

  if (method === "GET") {
    if (req.query?.id) {
      // fetch a single Blog by id
      const Blogs = await Blog.findById(req.query?.id);
      res.json(Blogs);
      // fetch Blog by tags
    } else if (req.query?.tags) {
      const Blogs = await Blog.find({ tags: req.query.tags });
      res.json(Blogs);
      // fetch Blog by category
    } else if (req.query?.blogcategory) {
      const Blogs = await Blog.find({ blogcategory: req.query.blogcategory });
      res.json(Blogs);
    }
    // fetch Blog by slug
    else if (req.query?.slug) {
      const Blogs = await Blog.find({ slug: req.query.slug });
      res.json(Blogs.reverse());
    } else {
      const Blogs = await Blog.find();
      res.json(Blogs.reverse());
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}