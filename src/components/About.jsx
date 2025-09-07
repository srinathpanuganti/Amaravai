import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, Users, MapPin, Clock } from "lucide-react";

const stats = [
  { label: "Years of Excellence", value: "15+", icon: Star },
  { label: "Happy Customers", value: "50K+", icon: Users },
  { label: "Cities Served", value: "25+", icon: MapPin },
  { label: "Daily Fresh Dishes", value: "100+", icon: Clock }
];

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <Badge className="bg-orange-100 text-orange-700 mb-6">
              Our Story
            </Badge>
            
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Bringing Authentic Indian Flavors to Charlotte
            </h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                At Bawarchi, we believe that great food brings people together. Our journey began 
                with a simple mission: to share the rich, diverse flavors of Indian cuisine with 
                communities across America.
              </p>
              
              <p>
                Every dish at Bawarchi tells a story - from the aromatic biryanis of Hyderabad to 
                the tandoori specialties of Punjab. We use traditional cooking methods, premium 
                ingredients, and family recipes passed down through generations.
              </p>
              
              <p>
                Our commitment to authenticity means we prepare everything from scratch daily, 
                using locally sourced ingredients whenever possible. This dedication to quality 
                has made us the #1 Indian restaurant chain in the USA.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-3">
                      <Icon className="h-6 w-6 text-orange-600" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <Card className="overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <img
                  src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kfGVufDB8fHx8MTc1NzI0ODMzMXww&ixlib=rb-4.1.0&q=85"
                  alt="Authentic Indian Cuisine"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </CardContent>
            </Card>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-2xl">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">#1</div>
                <div className="text-sm text-gray-600">Indian Restaurant Chain</div>
                <div className="text-sm text-gray-600">in USA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;