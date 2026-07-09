export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  category: 'ready-to-wear' | 'party-wear' | 'festive-wear' | 'designer-wear' | 'bridal' | 'mother-daughter' | 'limited-edition' | 'seasonal';
  fabric: string;
  embroidery: string;
  care: string;
  timeline: string;
  featured: boolean;
  isNewArrival?: boolean;
}

export interface CustomizationRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  color: string;
  fabric: string;
  neckline: string;
  sleeves: string;
  embroidery: string;
  notes?: string;
  inspirationUrls?: string[];
  createdAt: string;
}

export interface Consultation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  type: 'bridal' | 'custom';
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}
