import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import { v2 as cloudinary } from "cloudinary";

export const createRoom = async (req, res) => {
  try {
    const { roomType, pricePerNight, amenities } = req.body;
    const hotel = await Hotel.findOne({ owner: req.auth.userId });

    if (!hotel) return res.json({ success: false, message: "No Hotel Found" });

    const uploadImages = req.files.map(async (file) => {
      const response = await cloudinary.uploader.upload(file.path);
      return response.secure_url;
    });

    const images = await Promise.all(uploadImages);

    await Room.create({
      hotel: hotel._id,
      roomType,
      pricePerNight: +pricePerNight,
      amenities: JSON.parse(amenities),
      images,
    });
    res.json({ success: true, message: "Room created successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getRooms = async (req, res) => {
  try {
    // Update rooms without isAvailable to set it to true (one-time migration)
    await Room.updateMany(
      { isAvailable: { $exists: false } },
      { $set: { isAvailable: true } }
    );
    
    // Fetch all available rooms (single query - no duplication)
    const rooms = await Room.find({}).sort({ createdAt: -1 });
    
    console.log(`Found ${rooms.length} rooms in database`);
    
    if (rooms.length === 0) {
      console.log('No rooms found in database');
      return res.json({ success: true, rooms: [] });
    }
    
    // Manually populate hotel for each room
    const roomsWithHotels = await Promise.all(
      rooms.map(async (room) => {
        try {
          const roomObj = room.toObject();
          const hotelId = room.hotel;
          
          // Try to find hotel by ID
          let hotel = null;
          if (hotelId) {
            try {
              const mongoose = (await import("mongoose")).default;
              const ObjectId = mongoose.Types.ObjectId;
              
              // Try as ObjectId
              if (ObjectId.isValid(hotelId)) {
                hotel = await Hotel.findById(new ObjectId(hotelId));
              }
              
              // If not found, try as string
              if (!hotel) {
                hotel = await Hotel.findById(hotelId.toString());
              }
              
              // Last resort: try findOne
              if (!hotel) {
                hotel = await Hotel.findOne({ _id: hotelId });
              }
            } catch (idError) {
              console.error(`Error looking up hotel ${hotelId}:`, idError.message);
            }
          }
          
          // Add placeholder hotel if not found
          if (!hotel || !hotel.name) {
            roomObj.hotel = {
              _id: hotelId || 'unknown',
              name: 'Hotel Name Not Found',
              address: 'Address Not Available',
              city: 'City Not Available',
              contact: 'N/A'
            };
          } else {
            roomObj.hotel = hotel;
          }
          
          return roomObj;
        } catch (err) {
          console.error(`Error processing room ${room._id}:`, err.message);
          return null;
        }
      })
    );
    
    // Filter out null rooms
    const validRooms = roomsWithHotels.filter(room => room !== null);
    
    console.log(`Returning ${validRooms.length} rooms with hotel data`);
    
    res.json({ success: true, rooms: validRooms });
  } catch (error) {
    console.error("Error fetching rooms:", error);
    res.json({ success: false, message: error.message });
  }
};

export const getOwnerRooms = async (req, res) => {
  try {
    const hotelData = await Hotel.findOne({ owner: req.auth.userId });
    const rooms = await Room.find({ hotel: hotelData?._id?.toString() }).populate(
      "hotel"
    );
    res.json({ success: true, rooms });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const toggleRoomAvailability = async (req, res) => {
  try {
    const { roomId } = req.body;
    const roomData = await Room.findById(roomId);
    roomData.isAvailable = !roomData.isAvailable;
    await roomData.save();
    res.json({ success: true, message: "Room availability updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};