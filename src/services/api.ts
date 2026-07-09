import { supabase } from '@/lib/supabase';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from './mockData';
import { Product, CustomizationRequest, Consultation, Review } from '@/types';

// Helper to check if Supabase is active
const isSupabaseReady = (): boolean => {
  return supabase !== null;
};

// API Services
export const api = {
  // PRODUCTS
  async getProducts(filters?: {
    category?: string;
    featured?: boolean;
    isNewArrival?: boolean;
  }): Promise<Product[]> {
    if (isSupabaseReady()) {
      try {
        let query = supabase!.from('products').select('*');

        if (filters?.category) {
          query = query.eq('category', filters.category);
        }
        if (filters?.featured !== undefined) {
          query = query.eq('featured', filters.featured);
        }
        if (filters?.isNewArrival !== undefined) {
          query = query.eq('is_new_arrival', filters.isNewArrival);
        }

        const { data, error } = await query;
        if (error) throw error;
        if (data && data.length > 0) return data as Product[];
      } catch (err) {
        console.error('Failed to fetch products from Supabase, falling back to mock data:', err);
      }
    }

    // Fallback Mock Data Filtering
    let products = [...MOCK_PRODUCTS];
    if (filters?.category) {
      products = products.filter((p) => p.category === filters.category);
    }
    if (filters?.featured !== undefined) {
      products = products.filter((p) => p.featured === filters.featured);
    }
    if (filters?.isNewArrival !== undefined) {
      products = products.filter((p) => p.isNewArrival === filters.isNewArrival);
    }
    return products;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    if (isSupabaseReady()) {
      try {
        const { data, error } = await supabase!
          .from('products')
          .select('*')
          .eq('slug', slug)
          .single();

        if (error) throw error;
        if (data) return data as Product;
      } catch (err) {
        console.error(`Failed to fetch product by slug (${slug}) from Supabase, using mock data:`, err);
      }
    }

    const matched = MOCK_PRODUCTS.find((p) => p.slug === slug);
    return matched || null;
  },

  // CUSTOMIZATIONS
  async submitCustomizationRequest(
    request: Omit<CustomizationRequest, 'id' | 'createdAt'>
  ): Promise<CustomizationRequest> {
    const newRequest: CustomizationRequest = {
      ...request,
      id: `cust_${Math.random().toString(36).substring(2, 11)}`,
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseReady()) {
      try {
        const { data, error } = await supabase!
          .from('customization_requests')
          .insert([newRequest])
          .select()
          .single();

        if (error) throw error;
        if (data) return data as CustomizationRequest;
      } catch (err) {
        console.error('Failed to submit customization to Supabase, saving to local state:', err);
      }
    }

    // Save to LocalStorage for mock persistent demonstrations
    try {
      const stored = localStorage.getItem('bee_customization_requests');
      const list = stored ? JSON.parse(stored) : [];
      list.push(newRequest);
      localStorage.setItem('bee_customization_requests', JSON.stringify(list));
    } catch (e) {
      console.warn('LocalStorage not available for saving customization requests:', e);
    }

    return newRequest;
  },

  // CONSULTATIONS
  async bookConsultation(
    consultation: Omit<Consultation, 'id' | 'createdAt'>
  ): Promise<Consultation> {
    const newConsultation: Consultation = {
      ...consultation,
      id: `cons_${Math.random().toString(36).substring(2, 11)}`,
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseReady()) {
      try {
        const { data, error } = await supabase!
          .from('consultations')
          .insert([newConsultation])
          .select()
          .single();

        if (error) throw error;
        if (data) return data as Consultation;
      } catch (err) {
        console.error('Failed to book consultation in Supabase, saving to local state:', err);
      }
    }

    // Save to LocalStorage for mock persistent demonstrations
    try {
      const stored = localStorage.getItem('bee_consultations');
      const list = stored ? JSON.parse(stored) : [];
      list.push(newConsultation);
      localStorage.setItem('bee_consultations', JSON.stringify(list));
    } catch (e) {
      console.warn('LocalStorage not available for saving consultations:', e);
    }

    return newConsultation;
  },

  // REVIEWS
  async getReviews(): Promise<Review[]> {
    return MOCK_REVIEWS;
  },
};
