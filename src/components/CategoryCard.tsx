import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { TravelCategory } from '../types';

interface CategoryCardProps {
  name: TravelCategory;
  icon: string;
  description: string;
}

export default function CategoryCard({ name, icon, description }: CategoryCardProps) {
  // @ts-ignore
  const Icon = Icons[icon] || Icons.Map;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all cursor-pointer border border-transparent hover:border-travel-gold/20 flex flex-col items-center text-center group"
    >
      <div className="w-16 h-16 bg-travel-light rounded-2xl flex items-center justify-center mb-6 group-hover:bg-travel-gold group-hover:text-white transition-colors">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-serif mb-2">{name}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
