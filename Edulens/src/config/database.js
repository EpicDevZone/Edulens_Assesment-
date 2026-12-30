import mongoose from "mongoose";
import dns from "node:dns";
import config from "./config.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    await mongoose.connect(config.mongoURI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed :", error);
  }
};

export default connectDB;
