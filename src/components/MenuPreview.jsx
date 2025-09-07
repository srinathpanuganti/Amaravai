import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowRight, Utensils, Leaf } from "lucide-react";

const featuredItems = [
  {
    name: "Chicken Biryani",
    description: "Fragrant basmati rice cooked with marinated chicken and aromatic spices.",
    price: "$16.99",
    category: "Biryanis",
    image: "https://images.unsplash.com/photo-1666190092689-e3968aa0c32c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBiaXJ5YW5pfGVufDB8fHx8MTc1NzI0ODM1Mnww&ixlib=rb-4.1.0&q=85",
    isVeg: false
  },
  {
    name: "Tandoori Chicken",
    description: "Classic tandoori chicken marinated in yogurt and spices, grilled in clay oven.",
    price: "$14.99",
    category: "Tandoori",
    image: "https://images.unsplash.com/photo-1727280376746-b89107a5b0df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHx0YW5kb29yaXxlbnwwfHx8fDE3NTcyNDgzNTd8MA&ixlib=rb-4.1.0&q=85",
    isVeg: false
  },
  {
    name: "Paneer Tikka",
    description: "Marinated cottage cheese cubes grilled to perfection.",
    price: "$14.99",
    category: "Veg Appetizers",
    image: "https://images.unsplash.com/photo-1697155836252-d7f969108b5a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcHBldGl6ZXJzfGVufDB8fHx8MTc1NzI0ODM2M3ww&ixlib=rb-4.1.0&q=85",
    isVeg: true
  },
  {
    name: "Samosa (2 pc)",
    description: "A Vegetable blend in a crispy pastry shell. Vegan.",
    price: "$5.99",
    category: "Quick Bites",
    image: "https://images.unsplash.com/photo-1697155836252-d7f969108b5a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcHBldGl6ZXJzfGVufDB8fHx8MTc1NzI0ODM2M3ww&ixlib=rb-4.1.0&q=85",
    isVeg: true
  }
];

const MenuPreview = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Dishes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most popular dishes, crafted with authentic recipes and the finest ingredients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredItems.map((item, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-white"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-gray-900">
                    {item.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge 
                    variant="secondary" 
                    className="bg-orange-100 text-orange-700 font-semibold"
                  >
                    {item.price}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-gray-900">{item.name}</CardTitle>
                  {item.isVeg && (
                    <Leaf className="h-4 w-4 text-green-600" />
                  )}
                </div>
              </CardHeader>
              
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed line-clamp-3">
                  {item.description}
                </CardDescription>
                {item.isVeg && (
                  <div className="mt-3">
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      <Leaf className="h-3 w-3 mr-1" />
                      Vegetarian
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/menu">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-4 h-auto group">
              <Utensils className="mr-2 h-5 w-5" />
              View Full Menu
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;