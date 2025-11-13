import mongoose from "mongoose";

export async function mongooseConnect() {
   if (mongoose.connection.readyState === 1) {
      // Already connected
      return mongoose.connection.asPromise();
   }

   try {
      const uri = process.env.MONGODB_URI;
      if (!uri) throw new Error("MONGODB_URI not set in .env");

      const conn = await mongoose.connect(uri, {
         useNewUrlParser: true,
         useUnifiedTopology: true,
      });

      console.log("MongoDB connected to", conn.connection.name);
      return conn;
   } catch (err) {
      console.error("MongoDB connection error:", err);
      throw err;
   }
}
