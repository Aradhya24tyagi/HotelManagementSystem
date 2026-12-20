import React, { useEffect } from 'react';
import HotelCard from './HotelCard';
import Title from './Title';
import {useNavigate} from 'react-router-dom';
import {useAppContext} from '../context/AppContext'

const FeaturedDestination = () =>{
  const {rooms, navigate} = useAppContext();

  useEffect(() => {
    console.log('FeaturedDestination - Rooms:', rooms);
    console.log('FeaturedDestination - Rooms length:', rooms?.length || 0);
  }, [rooms]);

  // Show component even if no rooms (for debugging)
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
      <Title 
        title='Featured Destination' 
        subTitle='Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences.'
      />

      {rooms && rooms.length > 0 ? (
        <>
          <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
            {rooms.slice(0, 4).map((room, index) => {
              console.log('Rendering room:', room._id, room.roomType, room.hotel?.name);
              return <HotelCard key={room._id || index} room={room} index={index} />;
            })}
          </div>

          <button 
            onClick={() => {
              navigate('/AllRooms'); 
              window.scrollTo(0, 0);
            }}
            className='my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer'
          >
            view All Destinations
          </button>
        </>
      ) : (
        <div className='mt-20 text-center'>
          <p className='text-gray-500 mb-4'>No featured destinations available at the moment.</p>
          <p className='text-sm text-gray-400'>Check console for debugging info.</p>
        </div>
      )}
    </div>
  );
}

export default FeaturedDestination;
