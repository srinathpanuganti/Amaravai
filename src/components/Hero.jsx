import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowRight, Star, Clock, Award } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1585937421612-70a008356fbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kfGVufDB8fHx8MTc1NzI0ODMzMXww&ixlib=rb-4.1.0&q=85')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center space-x-2 mb-4">
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
            <span className="text-yellow-400 font-medium">#1 Indian Restaurant Chain in USA</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Authentic
            <span className="text-orange-400 block">Indian Flavors</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            Experience the finest Indian cuisine in Charlotte. From traditional recipes to modern presentations, 
            every dish tells a story of authentic flavors and culinary artistry.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mb-8">
            <div className="flex items-center space-x-2 text-white">
              <Clock className="h-5 w-5 text-orange-400" />
              <span>Fresh Daily</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <Award className="h-5 w-5 text-orange-400" />
              <span>Award Winning</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <Star className="h-5 w-5 text-orange-400" />
              <span>5-Star Rated</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/menu">
              <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-4 h-auto group">
                Explore Our Menu
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8 py-4 h-auto"
            >
              View Location
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
          <div className="text-sm text-gray-600 mb-1">Now in</div>
          <div className="text-2xl font-bold text-gray-900">Charlotte, NC</div>
        </div>
      </div>
    </div>
  );
};

export default Hero;