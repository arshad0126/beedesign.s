-- Create Tables for Bee Design Women's Fashion Studio

-- 1. Profiles Table for Customer Accounts & Saved Measurements
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  updated_at TIMESTAMP WITH TIME ZONE,
  full_name TEXT,
  phone TEXT,
  
  -- Saved Measurements (for future Custom Studio integration)
  bust_inch NUMERIC,
  waist_inch NUMERIC,
  hips_inch NUMERIC,
  height_inch NUMERIC,
  shoulder_inch NUMERIC,
  sleeve_length_inch NUMERIC
);

-- Enable Row Level Security (RLS) for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to profiles" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Allow users to update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Trigger to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (new.id, new.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- 2. Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  price NUMERIC NOT NULL,
  images TEXT[] DEFAULT '{}',
  category TEXT NOT NULL, -- 'ready-to-wear', 'party-wear', 'festive-wear', 'designer-wear', 'bridal', 'mother-daughter', 'limited-edition', 'seasonal'
  fabric TEXT,
  embroidery TEXT,
  care TEXT,
  timeline TEXT,
  featured BOOLEAN DEFAULT false,
  is_new_arrival BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to products" ON public.products
  FOR SELECT USING (true);


-- 3. Customization Requests Table
CREATE TABLE IF NOT EXISTS public.customization_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  color TEXT,
  fabric TEXT,
  neckline TEXT,
  sleeves TEXT,
  embroidery TEXT,
  notes TEXT,
  inspiration_urls TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'pending', -- 'pending', 'under_review', 'accepted', 'completed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.customization_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous submission of customization requests" ON public.customization_requests
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow users to view their own submissions" ON public.customization_requests
  FOR SELECT USING (email = auth.jwt()->>'email');


-- 4. Consultations Table
CREATE TABLE IF NOT EXISTS public.consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  type TEXT NOT NULL, -- 'bridal', 'custom'
  notes TEXT,
  status TEXT DEFAULT 'scheduled', -- 'scheduled', 'rescheduled', 'cancelled', 'completed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous booking of consultations" ON public.consultations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow users to view their own consultations" ON public.consultations
  FOR SELECT USING (email = auth.jwt()->>'email');
