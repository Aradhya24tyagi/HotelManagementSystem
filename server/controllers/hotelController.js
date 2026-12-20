import Hotel from "../models/Hotel.js";
import User from "../models/User.js";
import Booking from "../models/Booking.js";

export const registerHotel = async (req, res) => {
  try {
    console.log("=== Hotel Registration Started ===");
    const { name, address, contact, city } = req.body;
    console.log("Hotel data:", { name, address, contact, city });
    
    if (!req.user || !req.user._id) {
      console.error("User not authenticated in hotel registration");
      return res.status(401).json({ success: false, message: "User not authenticated" });
    }
    
    const owner = req.user._id;
    console.log("Owner ID:", owner);

    let hotel = await Hotel.findOne({ owner });
    console.log("Existing hotel found:", !!hotel);
    
    if (hotel) {
      // Update existing hotel instead of blocking
      console.log("Updating existing hotel:", hotel._id);
      hotel.name = name;
      hotel.address = address;
      hotel.contact = contact;
      hotel.city = city;
      await hotel.save();
      console.log("Hotel updated successfully");
    } else {
      console.log("Creating new hotel");
      hotel = await Hotel.create({ name, address, contact, city, owner });
      console.log("Hotel created successfully:", hotel._id);
    }

    console.log("Updating user role to hotelOwner");
    const updatedUser = await User.findByIdAndUpdate(owner, { role: "hotelOwner" }, { new: true });
    console.log("User role updated:", updatedUser?.role);

    // Seed demo bookings if none exist yet for this hotel
    const existingBookingsCount = await Booking.countDocuments({ hotel: hotel._id.toString() });
    console.log("Existing bookings count:", existingBookingsCount);
    
    if (existingBookingsCount === 0) {
      const demoBookings = [
        {
          user: owner.toString(),
          room: "demo-room-1",
          hotel: hotel._id.toString(),
          checkInDate: new Date(),
          checkOutDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
          totalPrice: 4000,
          guests: 2,
          status: "confirmed",
          paymentMethod: "Pay At Hotel",
          isPaid: true,
        },
        {
          user: owner.toString(),
          room: "demo-room-2",
          hotel: hotel._id.toString(),
          checkInDate: new Date(),
          checkOutDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          totalPrice: 8000,
          guests: 3,
          status: "confirmed",
          paymentMethod: "Pay At Hotel",
          isPaid: true,
        },
      ];
      await Booking.insertMany(demoBookings);
      console.log("Demo bookings created");
    }

    console.log("=== Hotel Registration Successful ===");
    res.status(201).json({ success: true, message: "Hotel registered/updated successfully" });
  } catch (error) {
    console.error("Hotel registration error:", error);
    res.status(500).json({ success: false, message: error.message || "Internal server error" });
  }
};