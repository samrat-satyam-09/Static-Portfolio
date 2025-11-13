import { mongooseConnect } from "@/lib/mongoose";
import { Contact } from "@/models/contact";

export default async function handle(req, res) {

  // if authenticated, connect to mongoDB
  await mongooseConnect();

  const { method } = req;
  if (method === "POST") {
    try {
      const { name, lastName, email, company, phone, country, project, price, description } = req.body;

      const contactDoc = await Contact.create({
        name, lastName, email, company, phone, country, project, price, description
      });

      res.status(201).json(contactDoc);

    } catch (error) {
      console.log("error while creating contact:", error);
      res.status(500).json({ error: "Failed to create contact" });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).json(`method ${method} not allowed!`)
  }
}
