import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from "../assets/assets";

const HotelCard = ({ room, index }) => {
  // Safety check for room data
  if (!room || !room.hotel) {
    return null;
  }

  const hotel = room.hotel;
  const imageUrl = room.images && room.images.length > 0 ? room.images[0] : 'https://via.placeholder.com/400x300';

  return (
    <Link to={'/rooms/' + room._id} onClick={() => scrollTo(0, 0)} key={room._id} className="relative max-w-70 w-full rounded-xl overflow-hidden bg-white text-gray-500/90 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]">
      
      <img src={imageUrl} alt={hotel.name || 'Hotel'} className="w-full h-60 object-cover rounded-t-xl" />

      {index % 2 === 0 && (
        <p className="px-3 py-1 absolute top-3 left-3 text-xs bg-white text-gray-800 font-medium rounded-full">
          Best Seller
        </p>
      )}

      <div className="p-4 pt-5">
        
        {/* Hotel Name and Rating */}
        <div className="flex items-center justify-between mb-2">
          <p className="font-playfair text-xl font-medium text-gray-800">{hotel.name || 'Hotel Name'}</p>
          <div className="flex items-center gap-1 text-yellow-500">
            <img src={assets.starIconFilled} alt="star-icon" className="w-4 h-4" /> 4.5
          </div>
        </div>

        {/* Address */}
        <p className="text-sm text-gray-600 mb-3">
          {hotel.address || 'Address not available'}
        </p>

        {/* Price and Book Now Button */}
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-gray-800">
            ${room.pricePerNight || 'N/A'} <span className="text-sm font-normal">/night</span>
          </p>

          <button className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50 transition-all cursor-pointer">
            Book Now
          </button>
        </div>

      </div>
    </Link>
  );
}

export default HotelCard;
