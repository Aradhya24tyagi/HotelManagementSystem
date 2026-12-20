import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

/* =========================
   CHECK AVAILABILITY LOGIC
========================= */
const checkAvailability = async ({ checkInDate, checkOutDate, room }) => {
  try {
    const bookings = await Booking.find({
      room,
      checkInDate: { $lte: checkOutDate },
      checkOutDate: { $gte: checkInDate },
    });

    return bookings.length === 0;
  } catch (error) {
    console.error("Availability Error:", error.message);
    return false;
  }
};

/* =========================
   CHECK AVAILABILITY API
========================= */
export const checkAvailabilityAPI = async (req, res) => {
  try {
    const { room, checkInDate, checkOutDate } = req.body;

    const isAvailable = await checkAvailability({
      checkInDate,
      checkOutDate,
      room,
    });

    res.json({ success: true, isAvailable });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================
   CREATE BOOKING
========================= */
export const createBooking = async (req, res) => {
  try {
    const { room, checkInDate, checkOutDate, guests, paymentMethod } = req.body;
    const userId = req.user._id;

    const isAvailable = await checkAvailability({
      checkInDate,
      checkOutDate,
      room,
    });

    if (!isAvailable) {
      return res.json({ success: false, message: "Room is not available" });
    }

    const roomData = await Room.findById(room).populate("hotel");
    if (!roomData) {
      return res.json({ success: false, message: "Room not found" });
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil(
      (checkOut.getTime() - checkIn.getTime()) / (1000 * 3600 * 24)
    );

    const totalPrice = roomData.pricePerNight * nights;

    // ✅ CREATE BOOKING
    const booking = await Booking.create({
      user: userId,
      room,
      hotel: roomData.hotel._id,
      guests: Number(guests),
      checkInDate,
      checkOutDate,
      totalPrice,
      paymentMethod: paymentMethod || "Pay at Hotel",
    });

    res.json({
      success: true,
      message: "Booking created successfully",
      booking,
    });

  } catch (error) {
    console.error("Create Booking Error:", error);
    res.json({ success: false, message: "Failed to create booking" });
  }
};

/* =========================
   GET USER BOOKINGS
========================= */
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user._id;

    const bookings = await Booking.find({ user: userId })
      .populate("hotel user")
      .sort({ createdAt: -1 });

    const bookingsWithRooms = await Promise.all(
      bookings.map(async (booking) => {
        try {
          if (booking.room && /^[0-9a-fA-F]{24}$/.test(booking.room)) {
            await booking.populate("room");
          }
          return booking;
        } catch {
          return booking;
        }
      })
    );

    res.json({ success: true, bookings: bookingsWithRooms });
  } catch (error) {
    console.error("Get User Bookings Error:", error);
    res.json({ success: false, message: "Failed to fetch bookings" });
  }
};

/* =========================
   GET HOTEL BOOKINGS
========================= */
export const getHotelBookings = async (req, res) => {
  try {
    const auth = typeof req.auth === "function" ? req.auth() : req.auth;
    const ownerId = req.user?._id || auth?.userId;

    const hotel = await Hotel.findOne({ owner: ownerId });
    if (!hotel) {
      return res.json({
        success: true,
        dashboardData: { totalBookings: 0, totalRevenue: 0, bookings: [] },
      });
    }

    const bookings = await Booking.find({ hotel: hotel._id })
      .populate("hotel user")
      .sort({ createdAt: -1 });

    const totalBookings = bookings.length;
    const totalRevenue = bookings.reduce(
      (acc, booking) => acc + Number(booking.totalPrice || 0),
      0
    );

    res.json({
      success: true,
      dashboardData: { totalBookings, totalRevenue, bookings },
    });
  } catch (error) {
    console.error("Hotel Booking Error:", error);
    res.json({ success: false, message: "Failed to fetch bookings" });
  }
};
