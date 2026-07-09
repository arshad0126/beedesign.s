'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Check, Sparkles } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { Button } from '@/components/ui/Button';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1200);
  };

  return (
    <StudioLayout>
      <section className="py-16 md:py-24 bg-luxury-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
              <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold">
                Atelier Communications
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-luxury-charcoal tracking-wide mb-6">
              Connect With Us
            </h1>
            <p className="font-sans text-sm md:text-base text-luxury-grey-dark leading-relaxed font-light">
              Whether you wish to schedule a private fitting in our suite, discuss fabric customization, or inquire about an existing tailored commission, we are here to assist.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-luxury-charcoal">The Studio Atelier</h3>
                <div className="space-y-4">
                  
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-sm text-luxury-charcoal font-medium">Bespoke Suite 404, Couture Blvd</p>
                      <p className="font-sans text-xs text-luxury-grey mt-0.5">Mayfair, London, W1S 2YF</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-sm text-luxury-charcoal font-medium">+44 (0) 20 7946 0192</p>
                      <p className="font-sans text-xs text-luxury-grey mt-0.5">Mon - Sat: 10:00 AM - 7:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-sm text-luxury-charcoal font-medium">atelier@bee-design.studio</p>
                      <p className="font-sans text-xs text-luxury-grey mt-0.5">General & Custom Consultations</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Private Appointments details */}
              <div className="border-t border-luxury-grey-light/60 pt-8 space-y-3">
                <h4 className="font-serif text-lg text-luxury-charcoal">Private Appointments</h4>
                <p className="font-sans text-xs text-luxury-grey leading-relaxed">
                  We highly recommend scheduling an appointment prior to visiting the London suite to ensure a dedicated stylist is allocated to your consultation.
                </p>
              </div>

            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7 bg-luxury-beige/10 border border-luxury-grey-light p-6 md:p-8">
              {success ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 border border-green-200 text-green-600 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-xl text-luxury-charcoal">Message Transmitted</h4>
                  <p className="font-sans text-xs text-luxury-grey leading-relaxed max-w-sm mx-auto">
                    We have received your message. A registry assistant will review your request and get back to you within 6 business hours.
                  </p>
                  <div className="pt-4">
                    <Button variant="outline" onClick={() => setSuccess(false)}>Send Another Message</Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-col space-y-1">
                    <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Your Name</label>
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
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Inquiry Specifications</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How may our designers assist you today? Please include any collection names or wedding dates..."
                      className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold placeholder:text-luxury-grey/50"
                    />
                  </div>

                  <div className="pt-2">
                    <Button variant="primary" className="w-full" isLoading={submitting} type="submit">
                      Transmit Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>
    </StudioLayout>
  );
}
