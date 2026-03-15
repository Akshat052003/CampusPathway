import React from 'react';
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';


const Footer = () => {
  return (
    <footer id='footer' className="bg-gray-900 text-white pt-16 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center mb-4">
              <GraduationCap size={32} className="text-blue-400" />
              <div className="ml-3">
                <p className="text-lg font-bold">CampusPathway</p>
                <p className="text-sm text-gray-400">University of Lucknow</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Empowering students with a unified platform for campus events, clubs, workshops, and placement opportunities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-400 transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Events</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Clubs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Workshops</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Placements</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="text-blue-400 mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-400">University of Lucknow, Lucknow, Uttar Pradesh 226007</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-blue-400 mr-3 flex-shrink-0" />
                <span className="text-gray-400">+91 522 2740 467</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-blue-400 mr-3 flex-shrink-0" />
                <span className="text-gray-400 break-words max-w-xs overflow-hidden sm:max-w-md">campuspathway.lkouniv@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">Stay Updated</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for the latest updates on campus events and opportunities.
            </p>
            <form className="space-y-3">
              <div>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-200"
                />
              </div>
              <button 
                type="submit" 
                className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} CampusPathway. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-6 text-sm text-gray-500">
                <li><a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gray-400 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
