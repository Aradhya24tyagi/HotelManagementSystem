import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';


// Example list of cities — replace or fetch from API as needed
const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Jaipur'];




const HotelReg = () => {
  
  const {setShowHotelReg,axios,getToken,setIsOwner,fetchUser,navigate}=useAppContext()

  const[name,setName]=useState("")
    const[address,setAddress]=useState("")
      const[contact,setContact]=useState("")
        const[city,setCity]=useState("")

const onSubmitHandler = async (e) => {
  e.preventDefault();

  try {
    const token = await getToken();
    if (!token) {
      toast.error("No authentication token available. Please log in again.");
      return;
    }
    
    console.log("Sending request with token:", token.substring(0, 20) + "...");
    
    const { data } = await axios.post(
      "/api/hotel",
      { name, contact, address, city },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (data.success) {
      toast.success(data.message || "Hotel registered successfully");
      setIsOwner(true);
      setShowHotelReg(false);
      
      // Refetch user data to update isOwner state from backend
      await fetchUser();
      
      // Reset form
      setName("");
      setAddress("");
      setContact("");
      setCity("");
      
      // Navigate to dashboard
      setTimeout(() => {
        navigate('/owner');
      }, 500);
    } else {
      toast.error(data.message || "Registration failed");
    }
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || "Failed to register hotel";
    toast.error(errorMessage);
    console.error("Hotel registration error:", error);
  }
};

  return (
    <div onClick={()=>setShowHotelReg(false)} className='fixed top-0 bottom-0 left-0 right-0 z-50 flex items-center justify-center bg-black/70'>
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className='bg-white rounded-xl p-4 flex flex-col md:flex-row relative w-11/12 md:w-3/4 lg:w-2/3'
      >
        {/* Left Side Image */}
        <img
          src={assets.regImage}
          alt='reg-Image'
          className='w-1/2 rounded-xl hidden md:block object-cover'
        />

        {/* Right Side Content */}
        <div className='flex-1 px-4'>
          <img
            src={assets.closeIcon}
            alt='close-icon'
            className='absolute top-4 right-4 h-4 w-4 cursor-pointer'
            onClick={(e) => {
              e.stopPropagation();
              setShowHotelReg(false);
            }}
          />
          <p className='text-2xl font-semibold mt-6'>Register Your Hotel</p>

          {/* Hotel Name */}
          <div className='w-full mt-4'>
            <label htmlFor='name' className='font-medium text-gray-500'>
              Hotel Name
            </label>
            <input
              id='name'
              type='text'
              placeholder='Type here'
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light'
              required
            />
          </div>

          {/* Phone */}
          <div className='w-full mt-4'>
            <label htmlFor='contact' className='font-medium text-gray-500'>
              Phone
            </label>
            <input
              id='contact'
              type='text'
              placeholder='Type here'
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light'
              required
            />
          </div>

          {/* Address */}
          <div className='w-full mt-4'>
            <label htmlFor='address' className='font-medium text-gray-500'>
              Address
            </label>
            <input
              id='address'
              type='text'
              placeholder='Type here'
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light'
              required
            />
          </div>

          {/* City */}
          <div className='w-full mt-4 max-w-60 mr-auto'>
            <label htmlFor='city' className='font-medium text-gray-500'>
              City
            </label>
            <select
              id='city'
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light'
              required
            >
              <option value=''>Select City</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <button
            type='submit'
            className='mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-md'
          >
            Register Hotel
          </button>
        </div>
      </form>
    </div>
  );
};

export default HotelReg;
