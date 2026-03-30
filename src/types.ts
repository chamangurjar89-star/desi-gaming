export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  category: TravelCategory;
  priceRange: string;
  rating: number;
}

export type TravelCategory = 
  | 'Adventure' 
  | 'Luxury' 
  | 'Budget' 
  | 'Family' 
  | 'Solo' 
  | 'Cultural' 
  | 'Beach' 
  | 'Mountain';

export interface ItineraryRequest {
  destination: string;
  duration: number;
  budget: string;
  travelers: number;
  interests: string[];
}
