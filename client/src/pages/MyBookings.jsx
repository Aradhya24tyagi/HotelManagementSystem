import React, { useState, useEffect } from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const { axios, getToken, user } = useAppContext();

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/user', {
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      });

      if (data.success) {
        setBookings(data.bookings);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  return (
    <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
      <Title
        title='My Bookings'
        subTitle='Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks.'
        align='left'
      />

      <div className='max-w-6xl mt-8 w-full text-gray-800'>
        <div className='hidden md:grid md:grid-cols-[2fr_1.5fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
          <div>Hotels</div>
          <div>Date & Timings</div>
          <div>Payment</div>
        </div>

        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div
              key={booking._id}
              className='grid grid-cols-1 md:grid-cols-[2fr_1.5fr_1fr] w-full border-b border-gray-300 py-6 first:border-t items-center'
            >
              {/* Hotel Details */}
              <div className='flex gap-4'>
                <img
                  src={booking.room?.images?.[0] || assets.regImage}
                  alt='hotel-img'
                  className='w-56 h-36 rounded shadow object-cover'
                />
                <div className='flex flex-col justify-center gap-1'>
                  <p className='font-playfair text-xl md:text-2xl'>
                    {booking.hotel?.name}{' '}
                    <span className='text-sm text-gray-500 font-inter'>({booking.room?.roomType || 'Standard'})</span>
                  </p>
                  
                  <div className='flex items-center gap-1 text-xs md:text-sm text-gray-500'>
                    <img src={assets.locationIcon} alt='location-icon' className='w-4' />
                    <span>{booking.hotel?.address}</span>
                  </div>

                  <div className='flex items-center gap-1 text-xs md:text-sm text-gray-500 mt-1'>
                    <img src={assets.guestsIcon} alt='guests-icon' className='w-4' />
                    <span>Guests: {booking.guests}</span>
                  </div>

                  <p className='font-medium text-sm md:text-base mt-1'>
                    Total: ${booking.totalPrice}
                  </p>
                </div>
              </div>

              {/* Date & Timings */}
              <div className='grid grid-cols-2 gap-4 mt-6 md:mt-0'>
                <div>
                  <p className='text-sm font-medium'>Check-In:</p>
                  <p className='text-sm text-gray-600'>
                    {new Date(booking.checkInDate).toDateString()}
                  </p>
                </div>
                <div>
                  <p className='text-sm font-medium'>Check-Out:</p>
                  <p className='text-sm text-gray-600'>
                    {new Date(booking.checkOutDate).toDateString()}
                  </p>
                </div>
              </div>

              {/* Payment */}
              <div className='flex flex-col gap-3 mt-6 md:mt-0'>
                <div className='flex items-center gap-2'>
                  <span className={`w-3 h-3 rounded-full ${booking.isPaid ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  <p className={`text-sm ${booking.isPaid ? 'text-green-600' : 'text-red-500'}`}>
                    {booking.isPaid ? 'Paid' : 'Unpaid'}
                  </p>
                </div>
                
                {!booking.isPaid && (
                  <button className='border border-gray-300 rounded-lg px-4 py-1.5 text-xs text-gray-600 hover:bg-gray-50 transition-all font-medium whitespace-nowrap w-fit'>
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className='py-10 text-center text-gray-500 font-inter'>No bookings found.</p>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
