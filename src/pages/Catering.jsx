import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import FeatureGrid from "../components/FeatureGrid";
import ContactInfo from "../components/ContactInfo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Users, Utensils, Clock, Award, Calendar, ChefHat, Heart, Star } from "lucide-react";

const cateringServices = [
  {
    icon: Users,
    title: "Corporate Events",
    description: "Professional catering for office meetings, conferences, and corporate celebrations with authentic Indian flavors.",
    badge: "Business"
  },
  {
    icon: Heart,
    title: "Wedding Catering",
    description: "Make your special day memorable with our exquisite Indian wedding menu and professional service.",
    badge: "Celebrations"
  },
  {
    icon: Calendar,
    title: "Private Parties",
    description: "Birthday parties, anniversaries, and family gatherings catered with love and traditional recipes.",
    badge: "Personal"
  },
  {
    icon: ChefHat,
    title: "Custom Menus",
    description: "Tailored menu options to meet your specific dietary needs, preferences, and budget requirements.",
    badge: "Personalized"
  },
  {
    icon: Clock,
    title: "On-Time Service",
    description: "Reliable delivery and setup service ensuring your event runs smoothly from start to finish.",
    badge: "Professional"
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Same restaurant-quality food prepared fresh using authentic recipes and premium ingredients.",
    badge: "Excellence"
  }
];

const cateringPackages = [
  {
    name: "Essential Package",
    serves: "10-15 People",
    price: "$199",
    description: "Perfect for small gatherings and office meetings",
    includes: [
      "Choice of 2 Appetizers",
      "3 Main Course Items",
      "Rice & Naan",
      "1 Dessert",
      "Setup & Cleanup"
    ],
    popular: false
  },
  {
    name: "Premium Package",
    serves: "20-30 People", 
    price: "$399",
    description: "Ideal for corporate events and family celebrations",
    includes: [
      "Choice of 3 Appetizers",
      "5 Main Course Items",
      "Biryani & Breads",
      "2 Desserts",
      "Beverages Included",
      "Professional Service"
    ],
    popular: true
  },
  {
    name: "Deluxe Package",
    serves: "50+ People",
    price: "$799",
    description: "Perfect for weddings and large celebrations",
    includes: [
      "Unlimited Appetizers",
      "8+ Main Course Items",
      "Live Cooking Stations",
      "Premium Dessert Bar",
      "Full Service Staff",
      "Custom Menu Options"
    ],
    popular: false
  }
];

const Catering = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <PageHeader
        title="Catering Services"
        subtitle="Authentic Indian Cuisine for Every Occasion"
        description="From intimate gatherings to grand celebrations, we bring the authentic flavors of India to your special events with professional service and attention to detail."
        badge="Premium Catering"
        backgroundImage="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMGV2ZW50fGVufDB8fHx8MTc1NzI0ODMzMXww&ixlib=rb-4.1.0&q=85"
      />

      <FeatureGrid
        title="Why Choose Amaravati Catering?"
        subtitle="Experience the difference that authentic ingredients, professional service, and passionate attention to detail make for your special events."
        features={cateringServices}
        columns={3}
      />

      {/* Catering Packages */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Catering Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our carefully crafted catering packages or let us create a custom solution for your event
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cateringPackages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`relative hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                  pkg.popular ? 'ring-2 ring-orange-500 scale-105' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-orange-500 text-white px-4 py-1">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900">
                    {pkg.name}
                  </CardTitle>
                  <div className="text-sm text-gray-600 mb-2">{pkg.serves}</div>
                  <div className="text-4xl font-bold text-orange-600 mb-2">
                    {pkg.price}
                  </div>
                  <CardDescription className="text-gray-600">
                    {pkg.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3 mb-8">
                    {pkg.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className={`w-full ${
                      pkg.popular 
                        ? 'bg-orange-600 hover:bg-orange-700' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                    size="lg"
                  >
                    Select Package
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Need a custom package? We're happy to work with your specific requirements and budget.
            </p>
            <Button variant="outline" size="lg" className="mr-4">
              Request Custom Quote
            </Button>
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              <Calendar className="h-5 w-5 mr-2" />
              Book Consultation
            </Button>
          </div>
        </div>
      </section> */}

      {/* Process Section */}
      <section className="py-16 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple steps to bring authentic Indian flavors to your event
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Consultation", desc: "Discuss your event details and preferences" },
              { step: "2", title: "Menu Planning", desc: "Custom menu design based on your needs" },
              { step: "3", title: "Confirmation", desc: "Finalize details and secure your date" },
              { step: "4", title: "Event Day", desc: "Professional service and delicious food" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 text-white rounded-full text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.desc}
                </p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-orange-200 transform translate-x-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactInfo />
      <Footer />
    </div>
  );
};

export default Catering;