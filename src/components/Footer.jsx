import React, { useState } from 'react';
import { Mail, Send, Facebook, Twitter, Youtube, Instagram, MapPin, Phone } from 'lucide-react';

export default function CompleteFooter() {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (email.trim()) {
      console.log('Newsletter subscription:', email);
      // Add your newsletter subscription logic here
      setEmail('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className=''>
      <div className=' flex justify-center items-center pt-8  relative -bottom-20'>

      {/* Orange Newsletter Section */}
      <div className="bg-orange-500 text-white rounded-2xl shadow-lg">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Left side - Newsletter branding */}
            <div className="flex items-center gap-6">
              {/* Mail icon container */}
              <div className="bg-white bg-opacity-20 p-3 rounded-2xl">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <Mail size={28} className="text-orange-500" />
                </div>
              </div>
              
              {/* Text content */}
              <div>
                <p className="text-lg font-medium opacity-90 mb-1">Keep Updated</p>
                <h2 className="text-4xl lg:text-5xl font-bold">Newsletter</h2>
              </div>
            </div>
            
            {/* Right side - Email subscription form */}
            <div className="w-full max-w-md lg:max-w-lg">
              <div className="flex rounded-xl overflow-hidden shadow-lg">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Email"
                  className="flex-1 px-6 py-4 text-lg bg-white bg-opacity-20 border-0 outline-none placeholder-white placeholder-opacity-70 text-white backdrop-blur-sm"
                />
                <button
                  onClick={handleSubmit}
                  className="px-6 lg:px-8 py-4 bg-white text-orange-500 font-semibold hover:bg-gray-50 transition-colors duration-200 flex items-center gap-2"
                  >
                  <Send size={20} />
                  <span className="hidden sm:inline font-medium">Subscribe</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
                  </div>

      {/* Black Footer Section */}
      <div className="bg-black text-white pt-20">
        {/* Main Footer Content */}
        <div className="px-8 py-16">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-black rounded-sm flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-xs"></div>
                  </div>
                </div>
                <h2 className="text-2xl font-bold">Kintamani</h2>
              </div>
              
              <p className="text-gray-400 leading-relaxed">
                Quis ipsum suspendisse ultrices lorem gravida. Risus commodo viverra maecenas accumsan.
              </p>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                  <Facebook size={20} className="text-white" />
                </div>
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                  <Twitter size={20} className="text-white" />
                </div>
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                  <Youtube size={20} className="text-white" />
                </div>
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                  <Instagram size={20} className="text-white" />
                </div>
              </div>
            </div>
            
            {/* Services Section */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Services</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>Dog Breeding</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>Dog Adoption</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>Dog Shelter</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>Dog Grooming</span>
                </li>
              </ul>
            </div>
            
            {/* Quick Links Section */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>About Us</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>Services</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>Pricing</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                  <span className="text-orange-500">▶</span>
                  <span>Blog</span>
                </li>
              </ul>
            </div>
            
            {/* Contact Section */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin size={20} className="text-orange-500 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">
                    Jl. Raya Mas Ubud No. IX, Gianyar, Bali, Indonesia.
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-orange-500 flex-shrink-0" />
                  <span className="text-gray-400">mail@company.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={20} className="text-orange-500 flex-shrink-0" />
                  <span className="text-gray-400">+62-864-349-1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Copyright Bar */}
        <div className="border-t border-gray-800 px-8 py-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              Copyright © 2020 JegTheme. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}