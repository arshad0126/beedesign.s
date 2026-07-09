'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Scissors, ShieldCheck } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';

export default function About() {
  return (
    <StudioLayout>
      {/* Editorial Header */}
      <section className="py-20 md:py-28 bg-luxury-beige/25">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-luxury-gold" />
            <span className="font-sans text-xs tracking-[0.25em] uppercase text-luxury-gold font-semibold">
              The Bee Design Atelier
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl text-luxury-charcoal tracking-wide leading-tight">
            Our Story & Craftsmanship
          </h1>
          <p className="font-sans text-base md:text-lg text-luxury-grey-dark max-w-3xl mx-auto leading-relaxed font-light">
            Bee Design was founded in response to the rise of mass production. We believed that women deserved more than generic sizes and compromises. We set out to create a sanctuary where outfits are co-created with you, honoring your individuality.
          </p>
        </div>
      </section>

      {/* Philosophy Splits */}
      <section className="py-24 bg-luxury-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
          
          {/* Block 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative aspect-[4/3] bg-luxury-beige">
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800"
                alt="Our design workshop"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col space-y-6 lg:pl-12">
              <h3 className="font-serif text-3xl text-luxury-charcoal tracking-wide">
                Individually Drafted Blocks
              </h3>
              <p className="font-sans text-sm md:text-base text-luxury-grey-dark leading-relaxed font-light">
                We do not believe in standard size charts. When you co-create an outfit at Bee Design, our senior patternmakers draft a unique paper pattern (a block) based solely on your specific physical measurements. This ensures the drape, line, and comfort of the final garment are completely personalized.
              </p>
            </div>
          </div>

          {/* Block 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center lg:flex-row-reverse">
            <div className="lg:col-span-6 lg:order-2 relative aspect-[4/3] bg-luxury-beige">
              <Image
                src="https://images.unsplash.com/photo-1584184924103-e310d9dc82fc?q=80&w=800"
                alt="Premium European fabrics"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:order-1 flex flex-col space-y-6 lg:pr-12">
              <h3 className="font-serif text-3xl text-luxury-charcoal tracking-wide">
                Materials of Substance
              </h3>
              <p className="font-sans text-sm md:text-base text-luxury-grey-dark leading-relaxed font-light">
                A silhouette is only as fine as the fabric it represents. We source our textiles exclusively from premier historical mills in Italy, Belgium, and France. Heavy Mulberry silk crepe, crisp silk mikado, structural linen blends, and deep silk velvets form the foundations of our collections.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values grid */}
      <section className="py-24 bg-luxury-beige/10 border-t border-luxury-grey-light/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h3 className="font-serif text-3xl text-luxury-charcoal tracking-wide">Our Atelier Values</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-luxury-ivory border border-luxury-grey-light flex items-center justify-center text-luxury-gold">
                <Scissors className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl text-luxury-charcoal">Honest Craftsmanship</h4>
              <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">
                We reject fast timelines. Every seam is wrapped in silk, every hem is hand-rolled, and embroidery is applied bead-by-bead by professional artisans.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-luxury-ivory border border-luxury-grey-light flex items-center justify-center text-luxury-gold">
                <Heart className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl text-luxury-charcoal">Lifelong Relationships</h4>
              <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">
                We store your measurement files and custom design histories in our private registry, making future tailored outfit commissions effortless and consistent.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-luxury-ivory border border-luxury-grey-light flex items-center justify-center text-luxury-gold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl text-luxury-charcoal">Unwavering Trust</h4>
              <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">
                We believe in complete transparency. We offer complimentary fitting alterations on all custom orders to ensure absolute comfort and styling confidence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
