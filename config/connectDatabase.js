
import mongoose from "mongoose";

export const connectDatabase = async (MongoDbUri) => {
  try {
    if (!MongoDbUri) {
      throw new Error("MongoDB URI is missing");
    }

    const { connection } = await mongoose.connect(MongoDbUri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(
      "MongoDB connected successfully:",
      connection.host
    );

    return connection;

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);

    throw error;
  }
};
