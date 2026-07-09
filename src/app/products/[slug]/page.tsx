'use client';

import React, { useEffect, useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Scissors, Calendar, MessageSquare, ArrowLeft, ArrowRight } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { api } from '@/services/api';
import { Product } from '@/types';

// Simple consultation form within the modal
interface BookingFormProps {
  productName: string;
  onSuccess: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ productName, onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', time: '', notes: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await api.bookConsultation({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      type: 'custom',
      notes: `Interested in co-designing / tailoring: ${productName}. Additional Notes: ${formData.notes}`,
    });
    setLoading(false);
    onSuccess();
  };

  return (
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Phone</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Consultation Date</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold text-luxury-grey"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Preferred Time</label>
          <select
            required
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold text-luxury-grey"
          >
            <option value="">Select a slot</option>
            <option value="10:00 AM">10:00 AM (Morning)</option>
            <option value="01:00 PM">01:00 PM (Midday)</option>
            <option value="04:00 PM">04:00 PM (Late Afternoon)</option>
            <option value="06:00 PM">06:00 PM (Sunset Fitting)</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col space-y-1">
        <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Custom Fitting Notes</label>
        <textarea
          rows={3}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="E.g., Special sizing requests, event deadlines, or custom monograms..."
          className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold placeholder:text-luxury-grey/50"
        />
      </div>
      <div className="pt-4">
        <Button variant="gold" className="w-full" isLoading={loading} type="submit">
          Confirm Consultation Request
        </Button>
      </div>
    </form>
  );
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetail({ params }: PageProps) {
  const { slug } = use(params);
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [suggested, setSuggested] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Gallery view state
  const [activeImage, setActiveImage] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ transform: 'scale(1)', transformOrigin: 'center' });

  // Modal open states
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const loadProductDetails = async () => {
      setLoading(true);
      const data = await api.getProductBySlug(slug);
      if (!data) {
        router.push('/404');
        return;
      }
      setProduct(data);
      setActiveImage(0);

      // Fetch suggested products (excluding current)
      const products = await api.getProducts({ category: data.category });
      setSuggested(products.filter((p) => p.id !== data.id).slice(0, 3));
      setLoading(false);
    };

    loadProductDetails();
  }, [slug, router]);

  // Image zoom handler on hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transform: 'scale(1.8)',
      transformOrigin: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transform: 'scale(1)',
      transformOrigin: 'center',
    });
  };

  if (loading || !product) {
    return (
      <StudioLayout>
        <div className="py-32 text-center font-serif text-xl text-luxury-grey">
          Unrolling Silk Bolt...
        </div>
      </StudioLayout>
    );
  }

  // Generate WhatsApp message link
  const encodedMsg = encodeURIComponent(
    `Hello Bee Design, I'm interested in discussing custom tailoring for "${product.name}" ($${product.price}). Can we arrange a details review?`
  );
  const whatsappUrl = `https://wa.me/1234567890?text=${encodedMsg}`;

  return (
    <StudioLayout>
      <section className="py-12 md:py-20 bg-luxury-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Back button */}
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-luxury-grey hover:text-luxury-charcoal mb-10 transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Catalog</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* 1. Gallery Section */}
            <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
              {/* Thumbnails */}
              <div className="flex md:flex-col gap-3 md:w-20 overflow-x-auto md:overflow-x-visible">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative aspect-[3/4] w-16 md:w-full border overflow-hidden bg-luxury-beige flex-shrink-0 ${
                      activeImage === idx ? 'border-luxury-gold' : 'border-luxury-grey-light'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image with Zoom capability */}
              <div
                className="relative flex-grow aspect-[3/4] bg-luxury-beige overflow-hidden cursor-crosshair border border-luxury-grey-light"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div
                  className="w-full h-full relative transition-transform duration-200 ease-out"
                  style={zoomStyle}
                >
                  <Image
                    src={product.images[activeImage]}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-4 right-4 bg-luxury-ivory/80 backdrop-blur-md px-3 py-1 text-[9px] tracking-widest uppercase text-luxury-charcoal border border-luxury-grey-light select-none pointer-events-none">
                  Hover to inspect weave
                </div>
              </div>
            </div>

            {/* 2. Details Section */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <div>
                <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold mb-1 block">
                  {product.category.replace('-', ' ')}
                </span>
                <h1 className="font-serif text-3xl md:text-4xl text-luxury-charcoal tracking-wide mb-3">
                  {product.name}
                </h1>
                <p className="font-sans text-xl font-medium text-luxury-charcoal-light">
                  ${product.price.toLocaleString()}
                </p>
              </div>

              <p className="font-sans text-sm md:text-base text-luxury-grey-dark leading-relaxed font-light">
                {product.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col space-y-3 pt-4 border-t border-luxury-grey-light">
                <Link href={`/customize?fabric=${encodeURIComponent(product.fabric)}&color=natural&style=${encodeURIComponent(product.name)}`} className="w-full">
                  <Button variant="gold" className="w-full flex items-center justify-center gap-2">
                    <Scissors className="w-4 h-4" />
                    <span>Customize This Silhouette</span>
                  </Button>
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="flex items-center justify-center gap-2 text-xs" onClick={() => setIsConsultationOpen(true)}>
                    <Calendar className="w-4 h-4 text-luxury-gold" />
                    <span>Book Consultation</span>
                  </Button>
                  
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
                    <Button variant="outline" className="w-full flex items-center justify-center gap-2 text-xs border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white">
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Stylist</span>
                    </Button>
                  </a>
                </div>
              </div>

              {/* Specifications Accordion */}
              <div className="pt-6">
                <Accordion>
                  <AccordionItem title="Fabrication Details">
                    <p>{product.fabric}</p>
                  </AccordionItem>
                  <AccordionItem title="Embellishment & Craftsmanship">
                    <p>{product.embroidery}</p>
                  </AccordionItem>
                  <AccordionItem title="Care Instructions">
                    <p>{product.care}</p>
                  </AccordionItem>
                  <AccordionItem title="Tailoring Timeline">
                    <p>{product.timeline}</p>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>

          </div>

          {/* Suggested Items */}
          {suggested.length > 0 && (
            <div className="mt-24 pt-16 border-t border-luxury-grey-light/65">
              <h3 className="font-serif text-2xl text-luxury-charcoal mb-10 tracking-wide text-center">
                Complementary Creations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {suggested.map((item) => (
                  <div key={item.id} className="group block">
                    <Link href={`/products/${item.slug}`} className="block">
                      <div className="relative aspect-[3/4] overflow-hidden bg-luxury-beige mb-4 border border-luxury-grey-light">
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          fill
                          className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                      </div>
                      <h4 className="font-serif text-lg text-luxury-charcoal group-hover:text-luxury-gold transition-colors duration-300">
                        {item.name}
                      </h4>
                      <p className="font-sans text-xs text-luxury-grey mt-1">
                        ${item.price.toLocaleString()}
                      </p>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Book Consultation Modal */}
      <Modal
        isOpen={isConsultationOpen}
        onClose={() => {
          setIsConsultationOpen(false);
          setBookingSuccess(false);
        }}
        title="Tailoring Consultation"
      >
        {bookingSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-green-100 mx-auto flex items-center justify-center text-green-600">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl text-luxury-charcoal">Fitting Slot Requested</h4>
            <p className="font-sans text-xs text-luxury-grey leading-relaxed">
              We have reserved your draft date. A senior stylist will review your profile guidelines and reach out via email/phone within 12 hours to verify details.
            </p>
            <div className="pt-4">
              <Button
                variant="primary"
                onClick={() => {
                  setIsConsultationOpen(false);
                  setBookingSuccess(false);
                }}
              >
                Close Window
              </Button>
            </div>
          </div>
        ) : (
          <BookingForm
            productName={product.name}
            onSuccess={() => setBookingSuccess(true)}
          />
        )}
      </Modal>
    </StudioLayout>
  );
}
