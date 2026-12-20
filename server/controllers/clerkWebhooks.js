import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
  try {
    if (!process.env.CLERK_WEBHOOK_SECRET) {
      console.error("CLERK_WEBHOOK_SECRET is not set");
      return res.status(500).json({ success: false, message: "Webhook secret not configured" });
    }

    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // IMPORTANT: verify using raw body (Buffer from express.raw())
    const payload = whook.verify(req.body, headers);
    const { type, data } = payload;

    console.log("Webhook received:", type, data.id);

    // Extract email (fallback to first available email)
    const email = data.email_addresses?.[0]?.email_address || data.primary_email_address || "no-email@example.com";
    
    // Extract username (fallback to email if name not available)
    const firstName = data.first_name || "";
    const lastName = data.last_name || "";
    const username = `${firstName} ${lastName}`.trim() || email.split("@")[0] || "User";
    
    // Extract image (fallback to default or empty string)
    const image = data.image_url || data.profile_image_url || "";

    const userData = {
      _id: data.id,
      email: email,
      username: username,
      image: image,
      role: "user", // Default role
      recentSearchedCities: [], // Initialize empty array
    };

    switch (type) {
      case "user.created":
        // Check if user already exists (in case webhook is called multiple times)
        const existingUser = await User.findById(data.id);
        if (existingUser) {
          console.log("User already exists, updating instead:", data.id);
          // Update but preserve existing data like recentSearchedCities
          const updatedUser = await User.findByIdAndUpdate(
            data.id,
            { 
              email: userData.email,
              username: userData.username,
              image: userData.image,
              // Don't overwrite role or recentSearchedCities if they exist
            },
            { new: true }
          );
          console.log("User updated in database:", updatedUser._id);
        } else {
          const newUser = await User.create(userData);
          console.log("User created in database:", newUser._id);
        }
        break;

      case "user.updated":
        // Update user but preserve existing fields like recentSearchedCities and role
        const currentUser = await User.findById(data.id);
        const updatedUser = await User.findByIdAndUpdate(
          data.id,
          { 
            email: userData.email,
            username: userData.username,
            image: userData.image,
            // Preserve role and recentSearchedCities if they exist
            ...(currentUser?.role && { role: currentUser.role }),
            ...(currentUser?.recentSearchedCities && { recentSearchedCities: currentUser.recentSearchedCities }),
          },
          { new: true, upsert: true }
        );
        console.log("User updated in database:", updatedUser._id);
        break;

      case "user.deleted":
        await User.findByIdAndDelete(data.id);
        console.log("User deleted from database:", data.id);
        break;

      default:
        console.log("Unhandled webhook type:", type);
        break;
    }

    return res.json({ success: true, message: "Webhook processed", type });

  } catch (error) {
    console.error("Webhook error:", error.message);
    return res.status(400).json({ success: false, message: error.message });
  }
};

export default clerkWebhooks;
