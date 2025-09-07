import React from "react";
import FeatureGrid from "./FeatureGrid";
import { Utensils, Clock, Award, MapPin, Leaf, Star } from "lucide-react";

const features = [
  {
    icon: Utensils,
    title: "Authentic Recipes",
    description: "Traditional Indian cooking methods passed down through generations",
    badge: "Heritage"
  },
  {
    icon: Clock,
    title: "Fresh Daily",
    description: "All dishes prepared fresh daily with locally sourced ingredients",
    badge: "Quality"
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "#1 Indian Restaurant Chain in USA, now serving Charlotte",
    badge: "Excellence"
  },
  {
    icon: Leaf,
    title: "Healthy Options",
    description: "Extensive vegetarian and vegan menu with organic ingredients",
    badge: "Wellness"
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Conveniently located in the heart of Charlotte, NC",
    badge: "Convenience"
  },
  {
    icon: Star,
    title: "5-Star Service",
    description: "Exceptional dining experience with personalized customer service",
    badge: "Service"
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <FeatureGrid
        title="Why Choose Bawarchi?"
        subtitle="Experience the difference that authentic ingredients, traditional cooking methods, and passionate service make in every dish we serve."
        features={features}
        columns={3}
      />
    </section>
  );
};

export default Features;