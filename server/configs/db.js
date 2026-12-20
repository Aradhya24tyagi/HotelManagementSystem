import mongoose from "mongoose";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      return;
    }

    if (mongoose.connection.readyState === 2) {
      return;
    }

    const connectionString = process.env.MONGODB_URI;
    if (!connectionString) {
      console.error("MONGODB_URI is not defined in environment variables");
      throw new Error("MONGODB_URI is missing");
    }

    let finalUri = connectionString;
    // Add DB name if not present
    if (!finalUri.includes('/hotel-management') && !finalUri.includes('?')) {
        finalUri = `${finalUri}/hotel-management`;
    } else if (finalUri.includes('?') && !finalUri.includes('/hotel-management')) {
        finalUri = finalUri.replace('?', '/hotel-management?');
    }

    console.log("Connecting to MongoDB...");
    await mongoose.connect(finalUri);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("Database connection error:", error.message);
    throw error;
  }
};

export default connectDB;
