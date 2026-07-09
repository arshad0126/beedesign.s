'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MessageCircle, Ruler, Scissors, Compass } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { ProductCard } from '@/components/luxury/ProductCard';
import { Button } from '@/components/ui/Button';
import { api } from '@/services/api';
import { Product, Review } from '@/types';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  useEffect(() => {
    const loadHomeData = async () => {
      const featured = await api.getProducts({ featured: true });
      const arrivals = await api.getProducts({ isNewArrival: true });
      const revs = await api.getReviews();
      setFeaturedProducts(featured.slice(0, 3));
      setNewArrivals(arrivals.slice(0, 4));
      setReviews(revs);
    };
    loadHomeData();
  }, []);

  return (
    <StudioLayout>
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-luxury-charcoal">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1800"
            alt="Luxury Fashion Studio"
            fill
            priority
            className="object-cover object-[center_35%] opacity-55 scale-105 animate-[scale-up_20s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/80 via-luxury-charcoal/30 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center gap-2 mb-4"
          >
            <Sparkles className="w-4 h-4 text-luxury-gold" />
            <span className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-luxury-gold font-semibold">
              Bespoke Haute Couture
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl text-luxury-ivory tracking-wide leading-tight mb-6"
          >
            Wear Your Identity
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="font-sans text-sm md:text-lg text-luxury-grey-light/95 max-w-xl mb-10 leading-relaxed font-light"
          >
            Welcome to Bee Design. We do not sell clothing; we craft tailored expressions of personality. Enter our studio and co-create your next outfit.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/customize">
              <Button variant="gold" size="lg" className="flex items-center gap-2">
                <span>Start Your Custom Design</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/collections">
              <Button variant="outline" size="lg" className="border-luxury-ivory text-luxury-ivory hover:bg-luxury-ivory hover:text-luxury-charcoal">
                Explore Collections
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Brand Ethos / Explanation */}
      <section className="py-24 bg-luxury-ivory">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-luxury-charcoal mb-8 tracking-wide">
            A Fashion Studio, Not An Online Shop
          </h2>
          <p className="font-sans text-base md:text-lg text-luxury-grey-dark max-w-3xl mx-auto leading-relaxed font-light mb-6">
            In an era of disposable fashion and assembly-line e-commerce, Bee Design honors the ancient art of dressmaking. We co-create outfits in partnership with you.
          </p>
          <p className="font-sans text-sm text-luxury-grey leading-relaxed max-w-2xl mx-auto">
            Every pattern is drafted to your specific measurements, every fabric is selected for its drape and weave, and every embellishment is hand-applied by skilled artisans. We compete on trust, premium craftsmanship, and lifetime relationships.
          </p>
        </div>
      </section>

      {/* 3. Featured Collections Categories */}
      <section className="py-12 bg-luxury-beige/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h3 className="font-serif text-3xl md:text-4xl text-luxury-charcoal tracking-wide">
              The Design Houses
            </h3>
            <div className="w-16 h-[1px] bg-luxury-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Ready to Wear Card */}
            <div className="relative group overflow-hidden aspect-[4/5] bg-luxury-charcoal">
              <Image
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800"
                alt="Ready to Wear Collection"
                fill
                className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-semibold mb-2">House Collection</span>
                <h4 className="font-serif text-2xl text-luxury-ivory mb-4">Ready To Wear</h4>
                <Link href="/products?category=ready-to-wear" className="text-xs text-luxury-ivory group-hover:text-luxury-gold tracking-widest uppercase flex items-center gap-2 transition-colors duration-300">
                  <span>View Capsule</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Custom Design Card */}
            <div className="relative group overflow-hidden aspect-[4/5] bg-luxury-charcoal">
              <Image
                src="https://images.unsplash.com/photo-1584184924103-e310d9dc82fc?q=80&w=800"
                alt="Custom Outfit Atelier"
                fill
                className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-semibold mb-2">Bespoke Atelier</span>
                <h4 className="font-serif text-2xl text-luxury-ivory mb-4">Custom Design Studio</h4>
                <Link href="/customize" className="text-xs text-luxury-ivory group-hover:text-luxury-gold tracking-widest uppercase flex items-center gap-2 transition-colors duration-300">
                  <span>Co-Create Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Bridal Card */}
            <div className="relative group overflow-hidden aspect-[4/5] bg-luxury-charcoal">
              <Image
                src="https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=800"
                alt="Bridal Studio Collection"
                fill
                className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-semibold mb-2">Private Suite</span>
                <h4 className="font-serif text-2xl text-luxury-ivory mb-4">Bridal Studio</h4>
                <Link href="/bridal" className="text-xs text-luxury-ivory group-hover:text-luxury-gold tracking-widest uppercase flex items-center gap-2 transition-colors duration-300">
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. New Arrivals Grid */}
      <section className="py-24 bg-luxury-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
            <div>
              <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold mb-1 block">New Additions</span>
              <h3 className="font-serif text-3xl md:text-4xl text-luxury-charcoal tracking-wide">
                Recent Creations
              </h3>
            </div>
            <Link href="/collections" className="font-sans text-xs tracking-widest uppercase text-luxury-charcoal hover:text-luxury-gold flex items-center gap-2 mt-4 md:mt-0 transition-colors duration-300 group">
              <span>View All Releases</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Studio Process */}
      <section className="py-24 bg-luxury-beige/20 border-t border-b border-luxury-grey-light/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold mb-1 block">Artisanal Workflow</span>
            <h3 className="font-serif text-3xl md:text-4xl text-luxury-charcoal tracking-wide">Our Creation Process</h3>
            <p className="font-sans text-xs text-luxury-grey mt-2">Crafting a bespoke garment is a journey of collaboration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-luxury-ivory border border-luxury-grey-light flex items-center justify-center text-luxury-gold">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl text-luxury-charcoal">1. Discover & Co-Design</h4>
              <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">
                Browse our curated design shapes or upload your own inspiration boards. Choose luxurious silks, linens, and velvets directly from premium European mills.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-luxury-ivory border border-luxury-grey-light flex items-center justify-center text-luxury-gold">
                <Ruler className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl text-luxury-charcoal">2. Precision Fit Drafting</h4>
              <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">
                Submit your measurements through our secure customer dashboard. Our master patternmakers draft an individual paper block specifically for your body shape.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-luxury-ivory border border-luxury-grey-light flex items-center justify-center text-luxury-gold">
                <Scissors className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl text-luxury-charcoal">3. Hand Craftsmanship</h4>
              <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">
                Artisans carefully cut and assemble your garment. Intricate hand-embroidery and finishes are executed to perfection prior to absolute inspection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Luxury Bridal Suite Section */}
      <section className="py-24 bg-luxury-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/5] bg-luxury-beige">
            <Image
              src="https://images.unsplash.com/photo-1518049360754-b8b8004f2913?q=80&w=800"
              alt="Luxury bridal fittings"
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col space-y-6 lg:pl-12">
            <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold">Bridal Studio Experience</span>
            <h3 className="font-serif text-3xl md:text-5xl text-luxury-charcoal leading-tight">
              An Atelier Session Crafted Around You
            </h3>
            <p className="font-sans text-sm md:text-base text-luxury-grey-dark leading-relaxed font-light">
              Designing your bridal ensemble is a deeply sacred memory. In our Bridal Studio, you work directly with a senior bridal stylist over 8 weeks to custom-tailor your gown, veil, and bridal entourage outfits.
            </p>
            <div className="space-y-4 pt-4 border-t border-luxury-grey-light">
              <div className="flex items-start gap-4">
                <span className="text-luxury-gold font-serif text-lg font-bold">I.</span>
                <p className="font-sans text-sm text-luxury-grey"><strong className="text-luxury-charcoal font-medium">Fabric Selection:</strong> Choose from pure Italian mikado, Chantilly lace, and lightweight silk organzas.</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-luxury-gold font-serif text-lg font-bold">II.</span>
                <p className="font-sans text-sm text-luxury-grey"><strong className="text-luxury-charcoal font-medium">Artisanal Fitting:</strong> Multiple interactive remote or in-studio fittings with muslin drafts.</p>
              </div>
            </div>
            <div className="pt-6">
            <Link href="/bridal">
              <Button variant="outline">Enter Bridal Studio</Button>
            </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Reviews / Testimonial Slider */}
      {reviews.length > 0 && (
        <section className="py-24 bg-luxury-charcoal text-luxury-ivory overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
            <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold mb-8">Studio Testimonials</span>
            
            <div className="min-h-[180px] flex items-center justify-center">
              <p className="font-serif text-xl md:text-3xl text-luxury-ivory/90 leading-relaxed italic max-w-3xl">
                &ldquo;{reviews[activeReviewIndex].content}&rdquo;
              </p>
            </div>
            
            <div className="mt-8 flex flex-col items-center space-y-1">
              <h5 className="font-serif text-lg text-luxury-gold font-light">{reviews[activeReviewIndex].name}</h5>
              <p className="font-sans text-[11px] text-luxury-grey tracking-wider uppercase">{reviews[activeReviewIndex].role}</p>
            </div>

            {/* Pagination dots */}
            <div className="flex space-x-3 mt-10">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReviewIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === activeReviewIndex ? 'bg-luxury-gold w-6' : 'bg-luxury-grey/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Studio Gallery / Lookbook grid */}
      <section className="py-24 bg-luxury-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold mb-1 block">Studio Lookbook</span>
            <h3 className="font-serif text-3xl text-luxury-charcoal tracking-wide">Captured Moments</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative aspect-[3/4] bg-luxury-beige overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600"
                alt="Luxury design piece"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative aspect-[3/4] bg-luxury-beige overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600"
                alt="Embroidery details close-up"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative aspect-[3/4] bg-luxury-beige overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600"
                alt="Client in tailored suit"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative aspect-[3/4] bg-luxury-beige overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600"
                alt="Premium silk roll drape"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
