import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets } from '../assets/assets';
import {useClerk,UserButton} from "@clerk/clerk-react"
import AuthButton from './AuthButton';
import { useAppContext } from "../context/AppContext";

// Book Icon Component
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 20l9 2V4l-9-2-9 2v18l9-2z" />
  </svg>
);

const Navbar = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Hotel', path: '/rooms' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {user,Navigate,isOwner,setShowHotelReg}=useAppContext()

  useEffect(() => {
    if(location.pathname !== '/'){
      setIsScrolled(true);
      return;
    }else{
      setIsScrolled(false)
    }
    setIsScrolled(prev => location.pathname !=='/' ? true:prev)

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${isScrolled ? "bg-white/70 shadow-lg text-gray-800 backdrop-blur-xl py-3 md:py-4 border-b border-gray-100" : "py-5 md:py-8 bg-black/5"}`}>
      
      {/* Logo */}
      <Link to='/' className="hover:scale-105 transition-transform duration-300">
        <img src={assets.logo} alt="logo" className={`h-9 ${isScrolled && "invert opacity-90"}`} />
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-6 lg:gap-10">
        {navLinks.map((link, i) => (
          <Link key={i} to={link.path} className={`group flex flex-col gap-0.5 text-sm font-medium tracking-wide uppercase ${isScrolled ? "text-gray-700" : "text-white"}`}>
            <span className="group-hover:text-blue-500 transition-colors duration-300">{link.name}</span>
            <div className={`h-0.5 w-0 group-hover:w-full transition-all duration-500 ${isScrolled ? "bg-blue-500" : "bg-white"}`} />
          </Link>
        ))}
        {user && (
           <button
          className={`border-2 px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-full cursor-pointer transition-all duration-300 transform hover:scale-105 ${isScrolled ? 'border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white' : 'border-white text-white hover:bg-white hover:text-black'}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Dashboard button clicked, navigating to /owner');
            navigate('/owner');
          }}
        >
          Dashboard
        </button>
        )}
       
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-6">
        <img src={assets.searchIcon} alt="search" className={`h-7 transition-all duration-500 cursor-pointer hover:scale-110 ${isScrolled && 'invert'}`} />
        <div className="hover:scale-105 transition-transform duration-300">
          <AuthButton />
        </div>
      </div>

      {/* Mobile Right */}
      <div className="flex items-center gap-3 md:hidden">
        <AuthButton />
        <img onClick={() => setIsMenuOpen(!isMenuOpen)} src={assets.menuIcon} alt="menu" className={`h-5 cursor-pointer ${isScrolled && "invert"}`} />
      </div>

      {/* Mobile Menu */}
      <div className={`fixed top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-xl text-base flex flex-col md:hidden items-center justify-center gap-8 font-semibold text-gray-900 transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <button className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full" onClick={() => setIsMenuOpen(false)}>
          <img src={assets.closeIcon} alt="close" className="w-6 h-6" />
        </button>

        {navLinks.map((link, i) => (
          <Link key={i} to={link.path} className="text-2xl hover:text-blue-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
            {link.name}
          </Link>
        ))}

        <button
          className="border-2 border-gray-900 px-10 py-3 text-sm font-bold uppercase tracking-widest rounded-full cursor-pointer hover:bg-gray-900 hover:text-white transition-all"
          onClick={() => {
            setIsMenuOpen(false);
            navigate('/owner');
          }}
        >
          Dashboard
        </button>

        <div className="mt-4">
          <AuthButton />
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
