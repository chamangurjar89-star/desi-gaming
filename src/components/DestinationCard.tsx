import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
          {destination.category}
        </div>
        <div className="absolute top-4 right-4 bg-travel-dark/80 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs font-bold">
          {destination.priceRange}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-2xl font-serif mb-1">{destination.name}</h3>
            <div className="flex items-center gap-1 text-gray-500 text-sm">
              <MapPin className="w-3 h-3" />
              {destination.country}
            </div>
          </div>
          <div className="flex items-center gap-1 bg-travel-gold/10 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 text-travel-gold fill-travel-gold" />
            <span className="text-sm font-bold">{destination.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-2 mb-6">
          {destination.description}
        </p>
        
        <button className="w-full flex items-center justify-center gap-2 py-3 border border-travel-dark rounded-xl font-semibold hover:bg-travel-dark hover:text-white transition-all group/btn">
          Explore Details
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
