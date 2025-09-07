import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Percent, Gift, Calendar, Clock, Star, Users, Utensils } from "lucide-react";

const currentPromotions = [
  {
    title: "Grand Opening Special",
    discount: "25% OFF",
    description: "Celebrate our Charlotte location opening with 25% off your entire order",
    validUntil: "December 31, 2024",
    code: "CHARLOTTE25",
    terms: "Valid for dine-in and takeout. Cannot be combined with other offers.",
    icon: Star,
    color: "bg-gradient-to-r from-orange-500 to-red-500",
    featured: true
  },
  {
    title: "Family Feast Friday",
    discount: "Buy 2 Get 1 Free",
    description: "Every Friday - Buy any 2 entrees and get the 3rd one free",
    validUntil: "Every Friday",
    code: "FAMILY3",
    terms: "Valid on Fridays only. Free item must be of equal or lesser value.",
    icon: Users,
    color: "bg-gradient-to-r from-blue-500 to-purple-500",
    featured: false
  },
  {
    title: "Lunch Special",
    discount: "$12.99",
    description: "Complete lunch combo with appetizer, main course, rice, and naan",
    validUntil: "Monday - Friday, 11 AM - 3 PM",
    code: "LUNCH99",
    terms: "Available weekdays only. Limited menu selection.",
    icon: Clock,
    color: "bg-gradient-to-r from-green-500 to-teal-500",
    featured: false
  },
  {
    title: "Birthday Special",
    discount: "Free Dessert",
    description: "Complimentary birthday dessert for the birthday person",
    validUntil: "Year Round",
    code: "BIRTHDAY",
    terms: "Valid ID required. Valid for parties of 4 or more.",
    icon: Gift,
    color: "bg-gradient-to-r from-pink-500 to-rose-500",
    featured: false
  },
  {
    title: "Student Discount",
    discount: "15% OFF",
    description: "Students get 15% off with valid student ID",
    validUntil: "Year Round",
    code: "STUDENT15",
    terms: "Valid student ID required. Dine-in only.",
    icon: Percent,
    color: "bg-gradient-to-r from-indigo-500 to-blue-500",
    featured: false
  },
  {
    title: "Catering Special",
    discount: "10% OFF",
    description: "Book catering for 20+ people and save 10%",
    validUntill: "Year Round",
    code: "CATER10",
    terms: "Minimum 20 people. 48-hour advance booking required.",
    icon: Utensils,
    color: "bg-gradient-to-r from-yellow-500 to-orange-500",
    featured: false
  }
];

const loyaltyProgram = {
  title: "Bawarchi Rewards Program",
  benefits: [
    "Earn 1 point for every $1 spent",
    "Get $10 reward for every 100 points",
    "Birthday month special offers",
    "Exclusive member-only promotions",
    "Early access to new menu items"
  ]
};

const Promotions = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <PageHeader
        title="Special Offers & Promotions"
        subtitle="Save More, Taste More"
        description="Discover our latest deals and special offers. From daily specials to seasonal promotions, there's always a reason to celebrate at Bawarchi."
        badge="Limited Time Offers"
        backgroundGradient="from-orange-50 to-red-50"
      />

      {/* Featured Promotion */}
      {currentPromotions.filter(promo => promo.featured).map((promo, index) => {
        const Icon = promo.icon;
        return (
          <section key={index} className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="overflow-hidden border-0 shadow-2xl">
                <div className={`${promo.color} p-8 text-white relative`}>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/20 text-white border-white/30">
                      <Star className="h-4 w-4 mr-1 fill-current" />
                      Featured Offer
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="p-3 bg-white/20 rounded-full">
                          <Icon className="h-8 w-8" />
                        </div>
                        <div>
                          <h2 className="text-3xl md:text-4xl font-bold">
                            {promo.title}
                          </h2>
                          <div className="text-xl font-medium opacity-90">
                            {promo.discount}
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-xl mb-6 opacity-90">
                        {promo.description}
                      </p>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-5 w-5" />
                          <span>Valid until: {promo.validUntil}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">Code:</span>
                          <Badge className="bg-white text-gray-900 font-mono text-lg px-3 py-1">
                            {promo.code}
                          </Badge>
                        </div>
                      </div>
                      
                      <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                        Claim This Offer
                      </Button>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-6xl md:text-8xl font-bold mb-4 opacity-90">
                        {promo.discount}
                      </div>
                      <p className="text-lg opacity-80">
                        Limited Time Only
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <p className="text-sm opacity-75">
                      {promo.terms}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </section>
        );
      })}

      {/* All Promotions */}
      {/* <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Current Promotions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take advantage of these amazing deals and save on your favorite Indian dishes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentPromotions.filter(promo => !promo.featured).map((promo, index) => {
              const Icon = promo.icon;
              return (
                <Card 
                  key={index} 
                  className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                >
                  <div className={`${promo.color} p-6 text-white`}>
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="h-8 w-8" />
                      <div className="text-2xl font-bold">
                        {promo.discount}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2">
                      {promo.title}
                    </h3>
                  </div>
                  
                  <CardContent className="p-6">
                    <p className="text-gray-600 mb-4">
                      {promo.description}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="h-4 w-4" />
                        <span>{promo.validUntil}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700">Code:</span>
                        <Badge variant="secondary" className="font-mono">
                          {promo.code}
                        </Badge>
                      </div>
                    </div>
                    
                    <Button className="w-full mb-4" variant="outline">
                      Use This Offer
                    </Button>
                    
                    <p className="text-xs text-gray-500">
                      {promo.terms}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* Loyalty Program */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {loyaltyProgram.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our rewards program and earn points with every visit. The more you dine, the more you save!
            </p>
          </div>

          <Card className="max-w-4xl mx-auto overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white text-center">
              <div className="text-6xl mb-4">🎁</div>
              <h3 className="text-2xl font-bold mb-2">Join Today & Get Started</h3>
              <p className="opacity-90">Sign up now and receive 50 bonus points</p>
            </div>
            
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">
                    Program Benefits:
                  </h4>
                  <div className="space-y-3">
                    {loyaltyProgram.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <div className="text-4xl font-bold text-orange-600 mb-2">100</div>
                    <div className="text-gray-600">Points = $10 Reward</div>
                  </div>
                  
                  <Button size="lg" className="bg-orange-600 hover:bg-orange-700 w-full">
                    Join Rewards Program
                  </Button>
                  
                  <p className="text-sm text-gray-500 mt-4">
                    It's free to join and you'll start earning immediately
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section> */}

      <Footer />
    </div>
  );
};

export default Promotions;