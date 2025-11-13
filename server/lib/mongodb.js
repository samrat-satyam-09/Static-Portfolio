import { MongoClient } from "mongodb";

let cachedClient = null;

export default async function connectToDatabase() {
   if (cachedClient) {
      return cachedClient.db(); // reuse cached client
   }

   const client = new MongoClient(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
   });

   try {
      await client.connect();
      console.log("MongoDB connected to DB:", client.db().databaseName);
      cachedClient = client;
      return client.db("MySpace-DB");
   } catch (error) {
      console.error("Error connecting to MongoDB:", error);
      throw error;
   }
}
