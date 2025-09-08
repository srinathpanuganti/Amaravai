import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, Phone, Clock, Mail, Star } from "lucide-react";

const ContactInfo = ({ showMap = false }) => {
  const contactDetails = [
    {
      icon: MapPin,
      title: "Visit Us",
      primary: "9 Hendrix Dr, Greenville, SC 29607",
      secondary: "Prime location in the heart of Greenville",
      action: "Get Directions"
    },
    {
      icon: Phone,
      title: "Call Us",
      primary: "+1 (864) 451-7050",
      secondary: "+1 864-636-5766",
      action: "Call Now"
    },
    {
      icon: Clock,
      title: "Hours",
      primary: "Mon-Sun: 11:00 AM - 10:00 PM",
      secondary: "Open every day for dine-in and takeout",
      action: null
    },
    {
      icon: Mail,
      title: "Email",
      primary: "xxx@amaravati.com",
      secondary: "We'll respond within 24 hours",
      action: "Send Email"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We'd love to hear from you. Visit us, call us, or send us a message anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactDetails.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-full mb-6">
                    <Icon className="h-8 w-8 text-orange-600" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {detail.title}
                  </h3>
                  
                  <p className="text-lg font-medium text-orange-600 mb-2">
                    {detail.primary}
                  </p>
                  
                  <p className="text-gray-600 mb-4 text-sm">
                    {detail.secondary}
                  </p>
                  
                  {detail.action && (
                    <Button variant="outline" size="sm" className="w-full">
                      {detail.action}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Restaurant Stats */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center space-x-2 text-yellow-400 mb-4">
              <Star className="h-6 w-6 fill-current" />
              <Star className="h-6 w-6 fill-current" />
              <Star className="h-6 w-6 fill-current" />
              <Star className="h-6 w-6 fill-current" />
              <Star className="h-6 w-6 fill-current" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              #1 Indian Restaurant Chain
            </h3>
            <p className="text-gray-600">
              Join thousands of satisfied customers who choose Amaravati for authentic Indian cuisine
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">25+</div>
              <div className="text-gray-600">Cities Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">100+</div>
              <div className="text-gray-600">Daily Fresh Dishes</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;