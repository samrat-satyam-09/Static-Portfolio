import { mongooseConnect } from "@/lib/mongoose";
import { Comment } from "@/models/Comment";

export default async function handle(req, res) {
  // if authenticated, connect to the mongoDB
  await mongooseConnect();

  const { method } = req;

  if (method === "POST") {
    try {
      const { name, email, title, contentpare, parent } = req.body;

      let commentDoc;

      if (parent) {
        // if parent comment Id is provided, create a child comment
        commentDoc = await Comment.create({
          name, email, title, contentpare, parent: parent
        });

        // update parent comment's by the children array
        await Comment.findByIdAndUpdate(parent, {
          $push: { children: commentDoc._id }
        })
      } else {
        // otherwise create a root comment
        commentDoc = await Comment.create({
          name, email, title, contentpare
        })
      }

      res.status(201).json(commentDoc);
    } catch (error) {
      console.log('Error while creating comment:', error);
      res.status(500).json({error: "Failed to creating comment"})
    }
  } else{
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}
