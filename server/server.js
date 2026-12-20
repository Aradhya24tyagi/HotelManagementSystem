import express from "express";
import "dotenv/config";
import cors from "cors";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import connectDB from "./configs/db.js";
import connectCloudinary from "./configs/cloudinary.js";
import clerkWebhooks from "./controllers/clerkWebhooks.js";

// Models
import User from "./models/User.js";
import Hotel from "./models/Hotel.js";
import Room from "./models/Room.js";
import Booking from "./models/Booking.js";

// Routes
import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRouter.js";
import roomRouter from "./routes/roomRouter.js";
import bookingRouter from "./routes/bookingRoutes.js";

const app = express();

// Middleware
app.use(cors({
  origin: true,
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use("/api/clerk", express.raw({ type: "application/json" }));
app.use(express.json());

// Clerk middleware
app.use(clerkMiddleware());

// Middleware to ensure DB connection for serverless (MUST be before routes)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection middleware error:", error);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});

// Routes
app.use("/api/user", userRouter);
app.use("/api/hotel", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter);
app.post("/api/clerk", clerkWebhooks);

// Root
app.get("/", (req, res) => {
  res.send("API is running");
});

// Test endpoint to check rooms - DIAGNOSTIC
app.get("/api/test-rooms", async (req, res) => {
  try {
    const totalRooms = await Room.countDocuments({});
    const allRooms = await Room.find({}).limit(5);
    
    const roomsInfo = await Promise.all(
      allRooms.map(async (room) => {
        let hotel = null;
        if (room.hotel) {
          try {
            hotel = await Hotel.findById(room.hotel);
          } catch (err) {
            console.error(`Hotel lookup error: ${err.message}`);
          }
        }
        return {
          roomId: room._id.toString(),
          roomType: room.roomType,
          hotelId: room.hotel,
          hotelName: hotel?.name || 'No hotel found',
          isAvailable: room.isAvailable
        };
      })
    );
    
    res.json({
      success: true,
      totalRooms,
      sampleRooms: roomsInfo,
    });
  } catch (error) {
    console.error('Test endpoint error:', error);
    res.json({ success: false, message: error.message });
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR HANDLER:", err);
  res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
});

// Local development server
if (process.env.VERCEL !== "1") {
  const startLocalServer = async () => {
    try {
      await connectDB();
      await connectCloudinary();
      const PORT = process.env.PORT || 3000;
      app.listen(PORT, () =>
        console.log(`Server running on http://localhost:${PORT}`)
      );
    } catch (error) {
      console.error("Local server initialization failed:", error);
    }
  };
  startLocalServer();
} else {
    connectCloudinary().catch(err => console.error("Cloudinary init error:", err));
}

export default app;
