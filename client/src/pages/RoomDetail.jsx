import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { roomCommonData, assets, facilityIcons } from '../assets/assets';
import StarRating from '../components/StarRating';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const RoomDetail = () => {
  const { id } = useParams();
  const {rooms,getToken,axios,navigate}=useAppContext()
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);
 const [checkInDate,setCheckInDate]=useState(null);
 const[checkOutDate,setCheckOutDate]=useState(null);
 const [guests,setGuests]=useState(1)  

 const [isAvailable,setIsAvailable]=useState(false)

 const checkAvailability = async (e) => {
  e.preventDefault(); // ✅ prevent page reload

  try {
    if (checkInDate >= checkOutDate) {
      toast.error('Check-in date should be less than check-out date');
      return;
    }

    const { data } = await axios.post(
      '/api/bookings/check-availability',
      {
        room: id,
        checkInDate,
        checkOutDate
      }
    );

    if (data.success) {
      if (data.isAvailable) {
        setIsAvailable(true);
        toast.success('Room is available');
      } else {
        setIsAvailable(false);
        toast.error('Room is not available');
      }
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};
 //onsubmithandler to check availability

 const onSubmitHandler = async (e) => {
  e.preventDefault();

  try {
    if (!isAvailable) {
      await checkAvailability(e);
      return;
    }

    const { data } = await axios.post(
      '/api/bookings/book',
      {
        room: id,
        checkInDate,
        checkOutDate,
        guests,
        paymentMethod: "Pay at Hotel"
      },
      {
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      }
    );

    if (data.success) {
      toast.success(data.message);
      navigate('/my-bookings');
      scrollTo(0, 0);
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};




  useEffect(() => {
    const room = rooms.find((room) => room._id === id);
    if (room) {
      setRoom(room);
      setMainImage(room.images[0]);
    }
  }, [rooms]);

  // Reset availability when inputs change
  useEffect(() => {
    setIsAvailable(false);
  }, [checkInDate, checkOutDate, guests]);

  return (
    room && (
      <div className="py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32">
        {/* Room Title */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
          <h1 className="text-3xl md:text-4xl font-playfair">
            {room.hotel.name}{' '}
            <span className="text-lg text-gray-600">({room.roomType})</span>
          </h1>
          <p className="text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full">
            20% OFF
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <StarRating />
          <p className="ml-2">200+ reviews</p>
        </div>

        {/* Address */}
        <div className="flex items-center gap-1 text-gray-500 mt-2">
          <img src={assets.locationIcon} alt="location-icon" />
          <span>{room.hotel.address}</span>
        </div>

        {/* Images */}
        <div className="flex flex-col lg:flex-row mt-6 gap-6">
          {/* Main Image */}
          <div className="lg:w-2/3 w-full">
            <img
              src={mainImage}
              alt="Main Room"
              className="w-full h-[400px] object-cover rounded-xl shadow-lg"
            />
          </div>

          {/* Thumbnails */}
          <div className="lg:w-1/3 flex lg:flex-col flex-row gap-4 overflow-auto">
            {room.images.length > 1 &&
              room.images.map((image, index) => (
                <img
                  key={index}
                  onClick={() => setMainImage(image)}
                  src={image}
                  alt={`Room Image ${index + 1}`}
                  className={`cursor-pointer rounded-lg object-cover w-24 h-24 border-2 ${
                    mainImage === image ? 'border-orange-500' : 'border-transparent'
                  }`}
                />
              ))}
          </div>
        </div>

        {/* Room highlights */}
        <div className="flex flex-col md:flex-row md:justify-between mt-10">
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl md:text-4xl font-playfair">
              Experience Luxury Like Never Before
            </h1>
            <div className="flex flex-wrap gap-3 mt-4">
              {room.amenities?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100"
                >
                  <img
                    src={facilityIcons[item]}
                    alt={item}
                    className="w-5 h-5"
                  />
                  <p className="text-xs">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Room Price */}
          <div className="mt-6 md:mt-0">
            <p className="text-2xl font-medium">${room.pricePerNight}/night</p>
          </div>
        </div>

        {/* Check-In Check-Out Form */}
        <form onSubmit={onSubmitHandler}
          className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl mx-auto mt-16 max-w-6xl"
        >
          <div className="flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500 w-full">
            {/* Check-In Date */}
            <div className="flex flex-col">
              <label htmlFor="checkInDate" className="font-medium">
                Check-In
              </label>
              <input
                type="date"
                id="checkInDate"
                value={checkInDate || ''}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>
          <div className='w-px h-15 bg-gray-300/70 max-md:hidden'></div>


            {/* Check-Out Date */}
            <div className="flex flex-col">
              <label htmlFor="checkOutDate" className="font-medium">
                Check-Out
              </label>
              <input
                type="date"
                id="checkOutDate"
                value={checkOutDate || ''}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>

            <div className='w-px h-15 bg-gray-300/70 max-md:hidden'></div>

            {/* Guests */}
            <div className="flex flex-col">
              <label htmlFor="guests" className="font-medium">
                Guests
              </label>
              <input
                type="number"
                id="guests"
                min="1"
                placeholder="1"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-20 rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>
          </div>

          {/* Book Now Button */}
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dull active:scale-95 transition-all text-white rounded-md w-full md:w-auto mt-6 md:mt-0 md:ml-8 px-6 py-3 text-base cursor-pointer"
          >
           {isAvailable ? "Book Now" : "Check Availability"}
          </button>
        </form>

        {/*common specifications */}
        <div className='mt-25 space-y-4'>
          {roomCommonData.map((spec,index)=>(
            <div key={index} className='flex items-start gap-2'>
              <img src={spec.icon} alt={`${spec.title}-icon`} className='w-6.5'/>
              <div>
                <p className='text-base'>{spec.title}</p>
                <p>{spec.description}</p>
                </div>
          
              </div>
          ))}
        </div>
        <div className='max-w-3xl border-y border-gray-300 my-15 py-10 text-gray-500'>
          <p> Guests will be allocated on the ground floor according to availability.
            you get a comfortable Two Bedroom apartment has a true city feeling.The
            price quoted is for two guest, at the guest slot please mark the number of 
            guests to get the exact price for the groups.The guests will be allocated ground floor according to availablility.
            you get the comfortable two bedroom apartment that has a true city feeling
          </p>
        </div>
        {/*Hosted by */}
        <div className='flex flex-col items-start gap-4'>
          
           
            <div>
              <p className='text-lg md:text-xl'>Hosted by {room.hotel.name}</p>
              <div className='flex items-center mt-1'>
                <StarRating/>
                <p className='ml-2'>200+ reviews</p>
              </div>
            </div>
          
        </div>
      </div>
    )
  );
};

export default RoomDetail;
