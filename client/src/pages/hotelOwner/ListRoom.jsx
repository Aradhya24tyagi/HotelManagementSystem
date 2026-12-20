import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth, useUser } from '@clerk/clerk-react';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const ListRoom = () => {
  const { getToken } = useAuth();
  const { user, isLoaded } = useUser();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const token = await getToken();

      const { data } = await axios.get(
        `${API_BASE_URL}/api/rooms/owner`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        setRooms(data.rooms || []);
      } else {
        toast.error(data.message || 'Failed to fetch rooms');
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
      toast.error(error.message || 'Something went wrong while fetching rooms');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAvailability = async (roomId, currentStatus) => {
    try {
      const token = await getToken();
      const { data } = await axios.post(
        `${API_BASE_URL}/api/rooms/toggle-availability`,
        { roomId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        // Update the room's availability status in local state
        setRooms(rooms.map(room => 
          room._id === roomId 
            ? { ...room, isAvailable: !currentStatus }
            : room
        ));
        toast.success('Room availability updated');
      } else {
        toast.error(data.message || 'Failed to update room availability');
      }
    } catch (error) {
      console.error('Error toggling room availability:', error);
      toast.error(error.message || 'Something went wrong');
    }
  };

  useEffect(() => {
    if (isLoaded && user) {
      fetchRooms();
    }
  }, [isLoaded, user]);

  return (
    <div className='p-6 md:p-8'>
      {/* Header Section */}
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>Room Listings</h1>
        <p className='text-gray-600 text-sm md:text-base'>
          View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users.
        </p>
      </div>

      {/* All Rooms Section */}
      <div className='mb-4'>
        <h2 className='text-lg font-semibold text-gray-900'>All Rooms</h2>
      </div>

      {/* Card-style Table Container */}
      <div className='bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='min-w-full'>
            <thead>
              <tr className='border-b border-gray-200'>
                <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>Name</th>
                <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>Facility</th>
                <th className='px-6 py-4 text-left text-sm font-semibold text-gray-900'>Price / night</th>
                <th className='px-6 py-4 text-right text-sm font-semibold text-gray-900'>
                  Actions
                  <svg className='inline-block ml-1 w-3 h-3' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 15l7-7 7 7' />
                  </svg>
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {loading ? (
                <tr>
                  <td colSpan={4} className='px-6 py-12 text-center text-gray-500'>
                    Loading rooms...
                  </td>
                </tr>
              ) : rooms.length === 0 ? (
                <tr>
                  <td colSpan={4} className='px-6 py-12 text-center text-gray-500'>
                    No rooms found. Add your first room to get started.
                  </td>
                </tr>
              ) : (
                rooms.map((room) => (
                  <tr key={room._id || room.id} className='hover:bg-gray-50 transition-colors'>
                    <td className='px-6 py-5'>
                      <div className='text-sm font-medium text-gray-900'>{room.roomType || room.name}</div>
                    </td>
                    <td className='px-6 py-5'>
                      <div className='text-sm text-gray-600'>
                        {room.amenities && room.amenities.length > 0
                          ? room.amenities.join(', ')
                          : 'No facilities listed'}
                      </div>
                    </td>
                    <td className='px-6 py-5'>
                      <div className='text-sm text-gray-900 font-medium'>
                        {room.pricePerNight || room.price || 'N/A'}
                      </div>
                    </td>
                    <td className='px-6 py-5 text-right'>
                      {/* Toggle Switch */}
                      <label className='relative inline-flex items-center cursor-pointer'>
                        <input
                          type='checkbox'
                          checked={room.isAvailable !== false}
                          onChange={() => handleToggleAvailability(room._id || room.id, room.isAvailable)}
                          className='sr-only peer'
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ListRoom;


