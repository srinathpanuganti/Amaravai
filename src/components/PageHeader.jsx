import React from "react";
import { Badge } from "./ui/badge";

const PageHeader = ({ 
  title, 
  subtitle, 
  description, 
  badge,
  backgroundImage,
  backgroundGradient = "from-orange-50 to-red-50"
}) => {
  return (
    <div 
      className={`relative py-20 ${backgroundImage ? 'text-white' : `bg-gradient-to-r ${backgroundGradient}`}`}
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      } : {}}
    >
      {backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
      )}
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {badge && (
            <Badge className="bg-orange-100 text-orange-700 mb-6">
              {badge}
            </Badge>
          )}
          
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
            backgroundImage ? 'text-white' : 'text-gray-900'
          }`}>
            {title}
          </h1>
          
          {subtitle && (
            <h2 className={`text-xl md:text-2xl font-medium mb-6 ${
              backgroundImage ? 'text-orange-200' : 'text-orange-600'
            }`}>
              {subtitle}
            </h2>
          )}
          
          {description && (
            <p className={`text-lg md:text-xl max-w-3xl mx-auto leading-relaxed ${
              backgroundImage ? 'text-gray-200' : 'text-gray-600'
            }`}>
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;