import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { menuData } from "../data/menuData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Utensils, Leaf, Fish, Coffee } from "lucide-react";

const categoryIcons = {
  "Quick Bites": Utensils,
  "Veg Soups": Leaf, 
  "Non Veg Soups": Utensils,
  "Street Food": Utensils,
  "Veg Appetizers": Leaf,
  "Non Veg Appetizers": Utensils,
  "Sea Food Appetizers": Fish,
  "Biryanis": Utensils,
  "Indo-Chinese": Utensils,
  "Veg Entrees": Leaf,
  "Non-Veg Entrees": Utensils,
  "Tandoori": Utensils,
  "Roti": Leaf,
  "South Indian": Utensils,
  "Dosa": Leaf,
  "Desserts": Coffee,
  "Drinks": Coffee
};

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState(menuData.categories[0]?.name || "");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-50 to-red-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Our Menu
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover authentic Indian flavors crafted with traditional recipes and the finest ingredients
            </p>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid grid-cols-4 lg:grid-cols-8 gap-2 h-auto p-2 bg-white rounded-lg shadow-sm mb-8">
            {menuData.categories.map((category) => {
              const Icon = categoryIcons[category.name] || Utensils;
              return (
                <TabsTrigger
                  key={category.name}
                  value={category.name}
                  className="flex flex-col items-center gap-1 p-3 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs font-medium">{category.name}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {menuData.categories.map((category) => (
            <TabsContent key={category.name} value={category.name} className="mt-8">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h2>
                <p className="text-gray-600">
                  {category.items.length} delicious {category.name.toLowerCase()} options
                </p>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg text-gray-900">{item.name}</CardTitle>
                        <Badge variant="secondary" className="bg-orange-100 text-orange-700 ml-2">
                          {item.price}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600 leading-relaxed">
                        {item.description}
                      </CardDescription>
                      {category.name.toLowerCase().includes('veg') && !category.name.toLowerCase().includes('non') && (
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
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default Menu;