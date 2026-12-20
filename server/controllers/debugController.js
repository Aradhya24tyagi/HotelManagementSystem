import User from "../models/User.js";
import Hotel from "../models/Hotel.js";

export const debugUserStatus = async (req, res) => {
  try {
    const userId = req.user?._id || req.auth?.userId;
    
    if (!userId) {
      return res.json({
        success: false,
        message: "No user ID found",
        debug: {
          reqUser: req.user,
          reqAuth: req.auth
        }
      });
    }

    // Find user in database
    const user = await User.findById(userId);
    
    // Find hotel owned by this user
    const hotel = await Hotel.findOne({ owner: userId });

    return res.json({
      success: true,
      debug: {
        userId: userId,
        userExists: !!user,
        userData: user ? {
          _id: user._id,
          email: user.email,
          username: user.username,
          role: user.role,
          recentSearchedCities: user.recentSearchedCities
        } : null,
        hotelExists: !!hotel,
        hotelData: hotel ? {
          _id: hotel._id,
          name: hotel.name,
          city: hotel.city,
          owner: hotel.owner
        } : null
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      stack: error.stack
    });
  }
};
