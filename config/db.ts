import mongoose from "mongoose";

class MongoConnection {
  private static instance: MongoConnection;
  private constructor() {}

  public static getInstance(): MongoConnection {
    if (!MongoConnection.instance) {
      MongoConnection.instance = new MongoConnection();
    }
    return MongoConnection.instance;
  }

  public async connect(): Promise<void> {
    if (mongoose.connection.readyState === 0) {
      try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/inventario");
        console.log("MongoDB conectado");
      } catch (error) {
        console.error("Error conectando a MongoDB:", error);
        process.exit(1);
      }
    } else {
      console.log("MongoDB ya está conectado");
    }
  }
}

export default MongoConnection.getInstance();
