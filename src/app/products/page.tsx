'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { ProductCard } from '@/components/luxury/ProductCard';
import { api } from '@/services/api';
import { Product } from '@/types';

const CATEGORIES = [
  { slug: 'all', name: 'All Capsules' },
  { slug: 'ready-to-wear', name: 'Ready To Wear' },
  { slug: 'designer-wear', name: 'Designer Collection' },
  { slug: 'bridal', name: 'Bridal Studio' },
  { slug: 'mother-daughter', name: 'Mother & Daughter' },
  { slug: 'festive-wear', name: 'Festive Wear' },
  { slug: 'party-wear', name: 'Party Wear' },
  { slug: 'limited-edition', name: 'Limited Edition' },
];

function ProductCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get('category') || 'all';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const filters = categoryParam !== 'all' ? { category: categoryParam } : undefined;
      const data = await api.getProducts(filters);
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, [categoryParam]);

  const handleCategorySelect = (slug: string) => {
    if (slug === 'all') {
      router.push('/products');
    } else {
      router.push(`/products?category=${slug}`);
    }
  };

  const getCategoryTitle = () => {
    const active = CATEGORIES.find((c) => c.slug === categoryParam);
    return active ? active.name : 'Collections';
  };

  return (
    <section className="py-16 md:py-24 bg-luxury-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header section */}
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-luxury-grey-light/50 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
              <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold">
                Studio Archive
              </span>
            </div>
            <h1 className="font-serif text-3.5xl md:text-5xl text-luxury-charcoal tracking-wide">
              {getCategoryTitle()}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-luxury-grey mt-4 md:mt-0 font-sans text-xs tracking-widest uppercase">
            <SlidersHorizontal className="w-4 h-4 text-luxury-gold" />
            <span>Curated Tailoring Filter</span>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto pb-4 mb-12 gap-3 scrollbar-none -mx-6 px-6 md:mx-0 md:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => handleCategorySelect(cat.slug)}
              className={`font-sans text-[11px] tracking-widest uppercase px-4 py-2 border transition-all duration-300 whitespace-nowrap focus:outline-none ${
                categoryParam === cat.slug
                  ? 'bg-luxury-charcoal text-luxury-ivory border-luxury-charcoal'
                  : 'bg-transparent text-luxury-grey border-luxury-grey-light hover:text-luxury-charcoal hover:border-luxury-charcoal'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Loading / Results grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse flex flex-col space-y-4">
                <div className="bg-luxury-beige aspect-[3/4]" />
                <div className="h-5 bg-luxury-beige w-2/3" />
                <div className="h-4 bg-luxury-beige w-1/3" />
                <div className="h-4 bg-luxury-beige w-1/4" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-luxury-grey-light">
            <p className="font-serif text-2xl text-luxury-grey-dark mb-2">No studio pieces found</p>
            <p className="font-sans text-sm text-luxury-grey max-w-md mx-auto">
              We release designs in limited cycles. Select another capsule or co-create your own from scratch.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default function ProductCatalog() {
  return (
    <StudioLayout>
      <Suspense fallback={
        <div className="py-24 text-center font-serif text-xl text-luxury-grey">
          Opening Atelier...
        </div>
      }>
        <ProductCatalogContent />
      </Suspense>
    </StudioLayout>
  );
}
