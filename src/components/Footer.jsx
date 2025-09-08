import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Mail, Star } from "lucide-react";
import logo from "../images/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2">
              <Link to="/" className="flex items-center">
                <img 
                    src={logo} 
                    alt="Bawarchi Logo" 
                    className="h-32 w-32 md:h-40 md:w-40 object-contain hover:scale-105 transition-transform duration-200"
                />
              </Link>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-md">
              Experience authentic Indian flavors in the heart of Amaravati. From traditional 
              recipes to modern presentations, every dish is crafted with passion and expertise.
            </p>
            
            <div className="flex items-center space-x-2 text-yellow-400">
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <span className="text-white ml-2">5.0 • 1,200+ Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <div className="space-y-4">
              <Link 
                to="/" 
                className="block text-gray-300 hover:text-orange-400 transition-colors duration-200"
              >
                Home
              </Link>
              <Link 
                to="/menu" 
                className="block text-gray-300 hover:text-orange-400 transition-colors duration-200"
              >
                Menu
              </Link>
              <Link 
                to="/our-story" 
                className="block text-gray-300 hover:text-orange-400 transition-colors duration-200"
              >
                About Us
              </Link>
              <Link 
                to="/contact" 
                className="block text-gray-300 hover:text-orange-400 transition-colors duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <div className="font-medium">9 Hendrix Dr, Greenville, SC 29607</div>
                  <div className="text-sm">Visit us for the finest dining experience</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400 flex-shrink-0" />
                <div className="text-gray-300">
                  <div className="font-medium">Call for Reservations</div>
                  <div className="text-sm">+1 (864) 451-7050 - Available 7 days a week</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300">
                  <div className="font-medium">Open Daily</div>
                  <div className="text-sm">11:00 AM - 10:00 PM</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400 flex-shrink-0" />
                <div className="text-gray-300">
                  <div className="font-medium">Email Us</div>
                  <div className="text-sm">xxx@amaravti.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Amaravati - Authentic Indian Cuisine. All rights reserved.
            </div>
            
            <div className="text-sm text-gray-400">
              <span className="inline-flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1 fill-current" />
                #1 Indian Restaurant Chain
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;