import { mongooseConnect } from '@/lib/mongoose';
import { Blog } from '@/models/Blog';
import { Comment } from '@/models/Comment';


export default async function handler(req, res) {

  const { slug } = req.query;

  await mongooseConnect();

  if (req.method === "GET") {
    try {
      // fetch blog by slug
      const blog = await Blog.findOne({ slug });
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" })
      }

      const comments = await Comment.find({ blog: blog._id }).sort({ createdAt: -1 });

      res.status(200).json({ blog, comments })
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error.message
      });
    }
  } else if (req.method === "POST") {
    try {
      const { name, email, title, contentpare, mainComment, parent } = req.body;

      const blog = await Blog.findOne({ slug });
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }

      let newComment;

      if (parent) {
        // Child comment
        const parentComment = await Comment.findById(parent);
        if (!parentComment) {
          return res.status(404).json({ message: "Parent comment not found" });
        }

        newComment = new Comment({
          name,
          email,
          title,
          contentpare,
          mainComment,
          parent: parentComment._id,
          blog: blog._id,
          parentName: parentComment.name,
        });

        await newComment.save();

        // Push child comment into parent's children array
        parentComment.children.push(newComment._id);
        await parentComment.save();

      } else {
        // Root comment
        newComment = new Comment({
          name,
          email,
          title,
          contentpare,
          mainComment,
          blog: blog._id,
        });

        await newComment.save();
      }

      // Add comment reference to Blog.comments array
      blog.comments.push(newComment._id);
      await blog.save();

      res.status(201).json(newComment);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error.message,
      });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}
