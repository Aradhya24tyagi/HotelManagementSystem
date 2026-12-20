import React from 'react';
import { 
  BuildingOfficeIcon, 
  HandThumbUpIcon, 
  ShieldCheckIcon, 
  ClockIcon, 
  CircleStackIcon, 
  CpuChipIcon, 
  GlobeAltIcon, 
  SparklesIcon 
} from '@heroicons/react/24/outline';

const About = () => {
  return (
    <div className="bg-white text-gray-900 font-sans leading-relaxed">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            filter: 'brightness(0.5)'
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            About <span className="text-blue-400">QuickStay</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
            Redefining the way you experience hospitality. Seamless booking, premium stays, 
            and unforgettable memories.
          </p>
        </div>
      </section>

      {/* Intro Section - The Problem & Solution */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">What is QuickStay?</h2>
            <p className="text-gray-600 mb-4">
              QuickStay is a modern hotel booking platform designed to simplify the travel planning process. 
              In an era where finding the perfect accommodation can be overwhelming, we bring clarity and ease 
              to your fingertips.
            </p>
            <p className="text-gray-600">
              Traditional booking systems often suffer from cluttered interfaces, hidden fees, and complex management 
              for hotel owners. QuickStay solves these issues by providing a streamlined, transparent, and 
              user-centric ecosystem that benefits both travelers and hospitality providers.
            </p>
          </div>
          <div className="bg-blue-50 p-8 rounded-3xl shadow-sm border border-blue-100">
            <h3 className="text-2xl font-semibold text-blue-900 mb-4 italic">"Simplicity is the ultimate sophistication."</h3>
            <p className="text-blue-800 text-opacity-80">
              Our platform focuses on what truly matters: finding a room that fits your needs instantly, 
              without the noise of unnecessary distractions.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose QuickStay - Feature Cards */}
      <section className="bg-gray-50 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose QuickStay</h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Real-time Availability */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <ClockIcon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-time Availability</h3>
              <p className="text-gray-600 text-sm leading-6">
                Instant updates on room status. No more double bookings or waiting for confirmation calls.
              </p>
            </div>

            {/* Seamless Management */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-blue-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <BuildingOfficeIcon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Owner Dashboard</h3>
              <p className="text-gray-600 text-sm leading-6">
                A dedicated space for hotel owners to list rooms, manage bookings, and track revenue effortlessly.
              </p>
            </div>

            {/* Premium Quality */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-blue-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <SparklesIcon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Curated Stays</h3>
              <p className="text-gray-600 text-sm leading-6">
                We partner with high-quality hotels to ensure that every booking meets a premium standard of comfort.
              </p>
            </div>

            {/* Secure Payments */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-blue-100">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheckIcon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Trusted Security</h3>
              <p className="text-gray-600 text-sm leading-6">
                Your data and privacy are our top priority. We use industry-standard encryption for all transactions.
              </p>
            </div>

            {/* User-Friendly UI */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-blue-100">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-6">
                <GlobeAltIcon className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Intuitive Design</h3>
              <p className="text-gray-600 text-sm leading-6">
                Navigate with ease. Our interface is designed for users of all ages and technical backgrounds.
              </p>
            </div>

            {/* Reliable Support */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-blue-100">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-6">
                <HandThumbUpIcon className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Always Improving</h3>
              <p className="text-gray-600 text-sm leading-6">
                We listen to our community. Frequent updates ensures QuickStay remains the fastest booking engine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 px-4 md:px-8 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
        <p className="text-lg text-gray-600 italic leading-relaxed">
          "At QuickStay, our mission is to make travel accessible and stress-free for everyone. 
          We believe that a great trip starts with a great place to stay, and we are dedicated to 
          technological innovation that connects travelers with their perfect destination effortlessly."
        </p>
      </section>
    </div>
  );
};

export default About;
