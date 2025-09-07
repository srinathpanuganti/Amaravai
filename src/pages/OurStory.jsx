import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import FeatureGrid from "../components/FeatureGrid";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Heart, Users, Award, Globe, ChefHat, Star, Clock, MapPin } from "lucide-react";

const storyMilestones = [
  {
    year: "2008",
    title: "The Beginning",
    description: "Founded with a dream to share authentic Indian flavors across America",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwa2l0Y2hlbnxlbnwwfHx8fDE3NTcyNDgzMzF8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    year: "2012", 
    title: "First Recognition",
    description: "Received 'Best Indian Restaurant' award and expanded to 5 locations",
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYXdhcmR8ZW58MHx8fHwxNzU3MjQ4MzMxfDA&ixlib=rb-4.1.0&q=85"
  },
  {
    year: "2018",
    title: "National Expansion", 
    description: "Became the #1 Indian restaurant chain with 25+ locations nationwide",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZXhwYW5zaW9ufGVufDB8fHx8MTc1NzI0ODMzMXww&ixlib=rb-4.1.0&q=85"
  },
  {
    year: "2024",
    title: "Charlotte Opening",
    description: "Proud to bring our authentic flavors to the beautiful city of Charlotte, NC",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kfGVufDB8fHx8MTc1NzI0ODMzMXww&ixlib=rb-4.1.0&q=85"
  }
];

const coreValues = [
  {
    icon: Heart,
    title: "Authenticity",
    description: "Every recipe is rooted in traditional Indian cooking methods passed down through generations",
    badge: "Heritage"
  },
  {
    icon: Users,
    title: "Community",
    description: "We believe food brings people together and strive to create a welcoming space for all",
    badge: "Family"
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Commitment to the highest quality ingredients and exceptional customer service",
    badge: "Quality"
  },
  {
    icon: Globe,
    title: "Diversity",
    description: "Celebrating the rich culinary diversity of India's various regions and traditions",
    badge: "Culture"
  },
  {
    icon: ChefHat,
    title: "Innovation",
    description: "Blending traditional recipes with modern presentation while maintaining authentic flavors",
    badge: "Creativity"
  },
  {
    icon: Star,
    title: "Hospitality",
    description: "Treating every guest like family with warm service and genuine care",
    badge: "Service"
  }
];

const achievements = [
  { number: "15+", label: "Years of Excellence", icon: Clock },
  { number: "25+", label: "Cities Nationwide", icon: MapPin },
  { number: "50K+", label: "Happy Customers", icon: Users },
  { number: "#1", label: "Indian Chain in USA", icon: Star }
];

const OurStory = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <PageHeader
        title="Our Story"
        subtitle="A Journey of Authentic Flavors"
        description="From humble beginnings to becoming America's #1 Indian restaurant chain, our story is one of passion, authenticity, and the dream to share India's rich culinary heritage."
        badge="Since 2008"
        backgroundImage="https://images.unsplash.com/photo-1585937421612-70a008356fbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kfGVufDB8fHx8MTc1NzI0ODMzMXww&ixlib=rb-4.1.0&q=85"
      />

      {/* Mission Statement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="bg-orange-100 text-orange-700 mb-6">
              Our Mission
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Bringing India's Culinary Heritage to America
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
              At Bawarchi, we are more than just a restaurant - we are cultural ambassadors, 
              sharing the vibrant flavors, traditions, and hospitality of India with communities 
              across America. Every dish we serve carries the story of its origin, prepared with 
              the same love and authenticity as it would be in an Indian home.
            </p>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8">
              <p className="text-xl font-medium text-gray-900 italic">
                "Food is our love language, and through every meal, we share a piece of India's heart with you."
              </p>
              <p className="text-gray-600 mt-2">- The Bawarchi Family</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey Through the Years
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a single location to a nationwide presence, here's how we've grown while staying true to our roots
            </p>
          </div>

          <div className="space-y-12">
            {storyMilestones.map((milestone, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <Card className="overflow-hidden shadow-lg">
                    <img
                      src={milestone.image}
                      alt={milestone.title}
                      className="w-full h-64 object-cover"
                    />
                  </Card>
                </div>
                
                <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge className="bg-orange-100 text-orange-700 text-lg px-4 py-2">
                      {milestone.year}
                    </Badge>
                    <div className="h-px bg-orange-200 flex-1"></div>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {milestone.title}
                  </h3>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <FeatureGrid
        title="Our Core Values"
        subtitle="The principles that guide everything we do, from sourcing ingredients to serving our guests"
        features={coreValues}
        columns={3}
      />

      {/* Achievements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and the trust our customers place in us
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-full mb-4">
                      <Icon className="h-8 w-8 text-orange-600" />
                    </div>
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-gray-600">
                      {achievement.label}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team & Philosophy */}
      <section className="py-16 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-orange-100 text-orange-700 mb-6">
                Our Philosophy
              </Badge>
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                More Than Just a Restaurant
              </h2>
              
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  At Bawarchi, we believe that food is the universal language of love and connection. 
                  Every recipe we serve has been carefully preserved and passed down through generations, 
                  carrying with it the stories and traditions of India's diverse culinary landscape.
                </p>
                
                <p>
                  Our chefs don't just cook - they are storytellers, cultural ambassadors who take pride 
                  in sharing the authentic flavors of their homeland. From the aromatic spices of the 
                  North to the coconut-rich curries of the South, every dish is a journey through India.
                </p>
                
                <p>
                  We source our ingredients with the same care that a home cook would, ensuring that 
                  every meal we serve meets the highest standards of quality and authenticity. 
                  This commitment to excellence has made us not just a restaurant, but a trusted 
                  part of the communities we serve.
                </p>
              </div>
            </div>

            <Card className="overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwa2l0Y2hlbnxlbnwwfHx8fDE3NTcyNDgzMzF8MA&ixlib=rb-4.1.0&q=85"
                alt="Our Kitchen"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </Card>
          </div>
        </div>
      </section>

      {/* Charlotte Welcome */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-orange-100 text-orange-700 mb-6">
            Welcome Charlotte
          </Badge>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Now Serving Charlotte, North Carolina
          </h2>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            We are thrilled to bring our authentic Indian flavors to the vibrant city of Charlotte. 
            As we continue our journey of sharing India's culinary heritage across America, 
            Charlotte represents an exciting new chapter in our story. We look forward to becoming 
            a cherished part of this wonderful community and serving you with the same passion 
            and authenticity that has made us America's #1 Indian restaurant chain.
          </p>
          
          <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-8 inline-block">
            <p className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to the Bawarchi Family!
            </p>
            <p className="text-gray-600">
              We can't wait to serve you and share our story through every delicious bite.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurStory;