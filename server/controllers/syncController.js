import User from "../models/User.js";
import { createClerkClient } from "@clerk/backend";

export const syncUserFromClerk = async (req, res) => {
  try {
    const auth = typeof req.auth === 'function' ? req.auth() : req.auth;
    const userId = req.user?._id || auth?.userId;
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "No user ID found"
      });
    }

    console.log("=== Syncing user from Clerk ===");
    console.log("User ID:", userId);

    // Check if user already exists
    let user = await User.findById(userId);
    
    if (user) {
      console.log("User already exists in database");
      return res.json({
        success: true,
        message: "User already exists",
        user: {
          _id: user._id,
          email: user.email,
          username: user.username,
          role: user.role
        }
      });
    }

    // Fetch user data from Clerk
    const clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
    const clerkUser = await clerkClient.users.getUser(userId);

    console.log("Fetched user from Clerk:", clerkUser.id);

    // Create user in MongoDB
    const email = clerkUser.emailAddresses?.[0]?.emailAddress || clerkUser.primaryEmailAddress || "no-email@example.com";
    const firstName = clerkUser.firstName || "";
    const lastName = clerkUser.lastName || "";
    const username = `${firstName} ${lastName}`.trim() || email.split("@")[0] || "User";
    const image = clerkUser.imageUrl || clerkUser.profileImageUrl || "";

    user = await User.create({
      _id: userId,
      email: email,
      username: username,
      image: image,
      role: "user",
      recentSearchedCities: []
    });

    console.log("User created in database:", user._id);

    return res.json({
      success: true,
      message: "User synced successfully",
      user: {
        _id: user._id,
        email: user.email,
        username: user.username,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Sync user error:", error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
