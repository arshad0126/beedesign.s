'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Heart, Flower, Compass } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { api } from '@/services/api';

const BRIDAL_TIMELINE = [
  {
    week: 'Week 1-2',
    title: 'Design Consultation & Vision',
    desc: 'Meet your dedicated bridal stylist. We discuss your venue, styling preferences, and review raw lace and fabric books over tea.',
  },
  {
    week: 'Week 3-4',
    title: 'Muslin Fitting & Draping',
    desc: 'A toile draft is built to your measurements in raw cotton muslin. We drape and adjust details to verify your exact silhouette lines.',
  },
  {
    week: 'Week 5-6',
    title: 'Fabric Crafting & Embroidery',
    desc: 'The chosen silks are cut. Our artisans hand-sew pearls, laces, and customized monogram details into the fabric panels.',
  },
  {
    week: 'Week 7-8',
    title: 'Final Fittings & Gown Delivery',
    desc: 'Final tweaks, bustle fittings, and styling. The completed gown is packed in our breathable studio garment box for delivery.',
  },
];

const BRIDAL_GALLERY = [
  'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=800',
  'https://images.unsplash.com/photo-1518049360754-b8b8004f2913?q=80&w=800',
  'https://images.unsplash.com/photo-1591551910797-224850cc0e6e?q=80&w=800',
];

export default function BridalStudio() {
  const [isOpen, setIsOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', notes: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await api.bookConsultation({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: '06:00 PM', // Sunset slot
      type: 'bridal',
      notes: `Bridal Consultation. Notes: ${formData.notes}`,
    });
    setLoading(false);
    setSuccess(true);
  };

  return (
    <StudioLayout>
      {/* Editorial Header */}
      <section className="relative h-[70vh] flex items-center justify-center bg-luxury-charcoal">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1518049360754-b8b8004f2913?q=80&w=1800"
            alt="Bridal Studio Editorial"
            fill
            priority
            className="object-cover object-[center_20%] opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-luxury-ivory flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-3"
          >
            <Sparkles className="w-4 h-4 text-luxury-gold" />
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold font-semibold">
              The Private Bridal Suite
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl md:text-6xl text-luxury-ivory tracking-wide leading-tight mb-6"
          >
            Atelier Bridal
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-sans text-sm md:text-base text-luxury-grey-light/90 max-w-xl mb-8 leading-relaxed font-light"
          >
            Step into a sanctuary of custom bridal tailoring. We design luxury wedding gowns, veils, and coordinates, crafted in collaboration with you.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Button variant="gold" size="lg" onClick={() => setIsOpen(true)}>
              Book Bridal Consultation
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Experience Intro */}
      <section className="py-24 bg-luxury-ivory">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-luxury-charcoal mb-8 tracking-wide">
            Designed With You, Crafted For You
          </h2>
          <p className="font-sans text-sm md:text-base text-luxury-grey-dark max-w-3xl mx-auto leading-relaxed font-light">
            We believe your wedding gown is the most intimate statement of your lifetime. Our bridal atelier works on a strict appointment basis, catering to a limited number of brides each season. Each dress is crafted in-studio, from first sketch to final thread-knot.
          </p>
        </div>
      </section>

      {/* Bridal Gallery */}
      <section className="py-12 bg-luxury-beige/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h3 className="font-serif text-2xl md:text-3xl text-luxury-charcoal mb-12 tracking-wide text-center">
            Bridal Showcase
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BRIDAL_GALLERY.map((img, idx) => (
              <div key={idx} className="relative aspect-[3/4] overflow-hidden bg-luxury-beige border border-luxury-grey-light shadow-md">
                <Image
                  src={img}
                  alt={`Bridal look ${idx + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-luxury-ivory">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold mb-1 block">Atelier Schedule</span>
            <h3 className="font-serif text-3xl text-luxury-charcoal tracking-wide">The 8-Week Bridal Journey</h3>
          </div>

          <div className="relative border-l border-luxury-gold/30 ml-4 md:ml-32 space-y-12 py-4">
            {BRIDAL_TIMELINE.map((item, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12">
                {/* Dots indicator */}
                <div className="absolute -left-[9px] top-1.5 w-4.5 h-4.5 rounded-full bg-luxury-gold border-4 border-luxury-ivory" />
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-start">
                  <div className="md:col-span-3">
                    <span className="font-sans text-xs font-semibold tracking-widest uppercase text-luxury-gold">{item.week}</span>
                  </div>
                  <div className="md:col-span-9 space-y-2">
                    <h4 className="font-serif text-xl text-luxury-charcoal">{item.title}</h4>
                    <p className="font-sans text-sm text-luxury-grey-dark leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bridal Testimonial */}
      <section className="py-24 bg-luxury-charcoal text-luxury-ivory text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <Heart className="w-8 h-8 text-luxury-gold mx-auto" />
          <p className="font-serif text-2xl md:text-3xl italic text-luxury-ivory/95 leading-relaxed">
            &ldquo;My Elysian Gown was tailored to absolute perfection. The personal muslin fittings made all the difference, and our family heirloom monogram hand-stitched on the inside skirt was an unforgettable detail.&rdquo;
          </p>
          <div className="space-y-1 pt-2">
            <h5 className="font-serif text-lg text-luxury-gold font-light">Alexandra Vance</h5>
            <p className="font-sans text-[10px] text-luxury-grey tracking-wider uppercase">Custom Mikado Silk Gown Bride</p>
          </div>
        </div>
      </section>

      {/* Booking Form Modal */}
      <Modal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setSuccess(false);
        }}
        title="Request Bridal Suite Consultation"
      >
        {success ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-green-100 mx-auto flex items-center justify-center text-green-600">
              <Flower className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl text-luxury-charcoal">Suite Invitation Reserved</h4>
            <p className="font-sans text-xs text-luxury-grey leading-relaxed">
              We have reserved your draft bridal slot. A senior bridal designer will call you within 12 hours to confirm your date, details, and arrange your initial consultation board.
            </p>
            <div className="pt-4">
              <Button
                variant="primary"
                onClick={() => {
                  setIsOpen(false);
                  setSuccess(false);
                }}
              >
                Close Window
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="flex flex-col space-y-1">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1">
                <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                />
              </div>
            </div>
            <div className="flex flex-col space-y-1">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Target Wedding Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold text-luxury-grey"
              />
            </div>
            <div className="flex flex-col space-y-1">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Bridal Style Intent</label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="E.g., Mikado satin fabrics, heavy train, matching veil length, or bridesmaid coordinates..."
                className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold placeholder:text-luxury-grey/50"
              />
            </div>
            <div className="pt-4">
              <Button variant="gold" className="w-full" isLoading={loading} type="submit">
                Book Bridal Consultation Slot
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </StudioLayout>
  );
}
