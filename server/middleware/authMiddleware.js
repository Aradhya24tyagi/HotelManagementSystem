import User from "../models/User.js";
import Hotel from "../models/Hotel.js";
import { createClerkClient } from "@clerk/backend";

export const protect = async (req,res,next)=>{
    try {
        let userId = null;
        
        // Debug: Log request headers - NEW CODE VERSION
        console.log("=== Auth Debug (NEW CODE) ===");
        console.log("Request method:", req.method);
        console.log("Request path:", req.path);
        
        // Get auth from req.auth (Clerk v1 uses function call or object)
        const auth = typeof req.auth === 'function' ? req.auth() : req.auth;
        
        if(auth && auth.userId){
            userId = auth.userId;
            console.log("Using userId from auth:", userId);
        } else {
            // ... (rest of the token extraction logic remains largely the same but uses userId)
            const authHeader = req.headers.authorization || req.headers.Authorization;
            
            if(!authHeader){
                console.error("No authorization header found in request");
                return res.status(401).json({success:false,message:"Authentication required - no token provided"})
            }
            
            if(!authHeader.startsWith('Bearer ') && !authHeader.startsWith('bearer ')){
                return res.status(401).json({success:false,message:"Invalid authorization format"})
            }
            
            const token = authHeader.substring(7);
            
            try {
                const clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
                const decoded = await clerkClient.verifyToken(token);
                userId = decoded.sub;
                console.log("Token verified, userId:", userId);
            } catch (verifyError) {
                console.error("Token verification failed:", verifyError.message);
                return res.status(401).json({success:false,message:"Invalid authentication token"})
            }
        }
        
        if(!userId){
            return res.status(401).json({success:false,message:"User ID not found in authentication"})
        }
        
        let user = await User.findById(userId);
        if (!user) {
            console.log("User not found in database, attempting to sync from Clerk...");
            try {
                const clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
                const clerkUser = await clerkClient.users.getUser(userId);
                
                const email = clerkUser.emailAddresses?.[0]?.emailAddress || clerkUser.primaryEmailAddress || "no-email@example.com";
                const firstName = clerkUser.firstName || "";
                const lastName = clerkUser.lastName || "";
                const username = `${firstName} ${lastName}`.trim() || email.split("@")[0] || "User";
                const image = clerkUser.imageUrl || clerkUser.profileImageUrl || "";

                // Check if this user already owns a hotel in our database
                const existingHotel = await Hotel.findOne({ owner: userId });
                const role = existingHotel ? "hotelOwner" : "user";
                
                if (existingHotel) {
                    console.log("Detected existing hotel ownership for user, setting role to hotelOwner");
                }

                user = await User.create({
                    _id: userId,
                    email,
                    username,
                    image,
                    role: role,
                    recentSearchedCities: []
                });
                
                console.log("User auto-synced and authenticated:", user._id, "Role:", user.role);
            } catch (syncError) {
                console.error("Auto-sync failed:", syncError.message);
                user = { _id: userId, role: "user", recentSearchedCities: [] };
            }
        } else {
            // Even if user exists, check if role needs update (edge case: owner newly added hotel)
            if (user.role === "user") {
                const ownsHotel = await Hotel.findOne({ owner: userId });
                if (ownsHotel) {
                   console.log("Updating role to hotelOwner for existing user");
                   user.role = "hotelOwner";
                   await user.save();
                }
            }
            console.log("Authentication successful for user:", user._id, "Role:", user.role);
        }
        
        req.user = user;
        next()
    } catch (error) {
        console.error("Auth middleware error:", error);
        res.status(500).json({success:false,message:error.message})
    }
}