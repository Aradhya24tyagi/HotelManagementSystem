import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend only logic as requested
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gray-50/50">
      {/* Hero Section */}
      <section className="bg-white py-16 md:py-24 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-16 lg:px-24 xl:px-32 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-gray-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Have questions about your stay or need assistance with a booking? Our dedicated team is here to help you 24/7.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-16 lg:px-24 xl:px-32 -mt-12">
        <div className="bg-white rounded-[2rem] shadow-2xl shadow-blue-900/5 flex flex-col lg:flex-row overflow-hidden border border-gray-100">
          
          {/* Contact Information */}
          <div className="bg-gray-50/50 p-8 md:p-12 lg:w-2/5 border-b lg:border-b-0 lg:border-r border-gray-100">
            <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-gray-900 mb-8">
              Contact Information
            </h2>
            <p className="text-gray-600 mb-12 font-light leading-relaxed">
              Choose your preferred way to reach us. Our team is dedicated to providing you with the best experience.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-5 group">
                <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-gray-100 group-hover:border-blue-100 group-hover:bg-blue-50/30 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">Phone</p>
                  <p className="text-gray-600 font-light">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-gray-100 group-hover:border-blue-100 group-hover:bg-blue-50/30 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">Email</p>
                  <p className="text-gray-600 font-light">support@quickstay.com</p>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-gray-100 group-hover:border-blue-100 group-hover:bg-blue-50/30 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">Location</p>
                  <p className="text-gray-600 font-light leading-relaxed">123 Hospitality Way, Suite 100,<br />New York, NY 10001</p>
                </div>
              </div>
            </div>

            <div className="mt-16 md:mt-24 pt-10 border-t border-gray-100">
              <p className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Connect With Us</p>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'Twitter'].map((social) => (
                  <div key={social} className="w-11 h-11 rounded-2xl bg-white border border-gray-100 flex items-center justify-center hover:border-blue-200 hover:bg-blue-50/30 hover:scale-110 transition-all cursor-pointer shadow-sm">
                    <div className="w-5 h-5 bg-gray-200 rounded-sm"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 md:p-12 lg:w-3/5 bg-white">
            <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-gray-900 mb-8">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/30 focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all placeholder:text-gray-300"
                  />
                </div>
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/30 focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/30 focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all resize-none placeholder:text-gray-300"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full md:w-auto px-12 py-4 bg-blue-600 hover:bg-black text-white font-semibold rounded-2xl shadow-xl shadow-blue-600/10 hover:shadow-black/10 transition-all duration-300 active:scale-[0.98]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map or Image Section */}
      <section className="container mx-auto px-4 md:px-16 lg:px-24 xl:px-32 mt-20">
        <div className="h-64 md:h-96 w-full rounded-3xl overflow-hidden grayscale contrast-125 opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700 border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1600" 
              alt="Hotel Exterior" 
              className="w-full h-full object-cover"
            />
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="container mx-auto px-4 md:px-16 lg:px-24 xl:px-32 mt-20 text-center py-12">
        <div className="bg-gray-100/50 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-4">Looking for quick answers?</h2>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">Check out our help center and frequently asked questions for immediate assistance.</p>
          <button className="text-blue-600 font-medium hover:underline flex items-center gap-2 mx-auto">
            Visit Help Center
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
