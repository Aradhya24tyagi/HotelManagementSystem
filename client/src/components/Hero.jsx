import React, { useState } from "react";
import { assets, cities } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const Hero = () => {
  const { navigate, getToken, axios, setSearchedCities } = useAppContext();
  const [destination, setDestination] = useState("");

  const onSearch = async (e) => {
    e.preventDefault();
    navigate(`/rooms?destination=${destination}`);

    await axios.post(
      "/api/user/store-recent-search",
      { recentSearchedCity: destination },
      { headers: { Authorization: `Bearer ${getToken()}` } }
    );

    setSearchedCities((prev) => {
      const updatedSearchedCities = [...prev, destination];
      if (updatedSearchedCities.length > 3) {
        updatedSearchedCities.shift();
      }
      return updatedSearchedCities;
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className='relative h-screen w-full flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white overflow-hidden'>
      {/* Background Image with Gradient Overlay */}
      <div 
        className='absolute inset-0 bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-center z-[-1]'
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl"
      >
        <motion.p 
          variants={itemVariants}
          className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide inline-block mb-6 shadow-lg shadow-blue-500/10 uppercase"
        >
          The Ultimate Hotel Experience
        </motion.p>
        
        <motion.h1 
          variants={itemVariants}
          className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 drop-shadow-sm"
        >
          Discover Your Perfect <span className="text-blue-400">Gateway</span> Destination
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-gray-200 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-xl"
        >
          Unparalleled luxury and comfort await at the world's most exclusive
          hotels and resorts. Start your journey today and find your home away from home.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
          <button 
            onClick={() => navigate('/rooms')}
            className="px-10 py-4 bg-blue-600 hover:bg-white hover:text-blue-600 text-white font-semibold rounded-2xl shadow-xl shadow-blue-600/20 transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
          >
            Explore Hotels
          </button>
          <button 
            onClick={() => navigate('/about')}
            className="px-10 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold rounded-2xl border border-white/20 transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
          >
            Learn More
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
