'use client';

import React from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';

export default function FAQ() {
  return (
    <StudioLayout>
      <section className="py-16 md:py-24 bg-luxury-ivory">
        <div className="max-w-4xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
              <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold">
                Studio Registry
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-luxury-charcoal tracking-wide">
              Frequently Asked Inquiries
            </h1>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          </div>

          {/* Accordion container */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl text-luxury-gold mb-4 border-b border-luxury-grey-light/50 pb-2">The Custom Atelier</h3>
              <Accordion>
                <AccordionItem title="How does the co-creation custom studio work?">
                  Our Custom Design Studio lets you choose an inspiration archetype, pick luxurious fabrics, define necklines/sleeves, and specify custom notes. Once submitted, our pattern designers create a custom paper block mapping your measurements. We guide you through digital fittings prior to sewing.
                </AccordionItem>
                <AccordionItem title="Can I upload my own sketches or images?">
                  Yes, in Step 1 of the Custom Studio you can upload sketches, Pinterest boards, or lookbook inspirations. Our team of stylists will translate these visual boards into realistic garment pattern schemas.
                </AccordionItem>
                <AccordionItem title="Can I order swatches of the silks and linens?">
                  Certainly. We can arrange a curated Swatch Kit containing small cuts of our Mulberry silks, Mikado satins, and Belgian linen blends. Please contact the studio directly at atelier@bee-design.studio to coordinate shipment.
                </AccordionItem>
              </Accordion>
            </div>

            <div>
              <h3 className="font-serif text-xl text-luxury-gold mb-4 border-b border-luxury-grey-light/50 pb-2">Fittings & Measurements</h3>
              <Accordion>
                <AccordionItem title="How do I submit my measurement details?">
                  After placing a customized commission, you will receive an invitation to log your measurements. You can do this at home with our video sizing tutorial, or schedule a short remote video fitting with a studio stylist who will guide you step-by-step.
                </AccordionItem>
                <AccordionItem title="What happens if the garment does not fit perfectly?">
                  We compete on trust and craftsmanship. If a tailored garment requires modifications, we offer complimentary local alterations or studio adjustments within 30 days of receiving your item.
                </AccordionItem>
              </Accordion>
            </div>

            <div>
              <h3 className="font-serif text-xl text-luxury-gold mb-4 border-b border-luxury-grey-light/50 pb-2">Timelines & Delivery</h3>
              <Accordion>
                <AccordionItem title="What is the tailoring timeline?">
                  Since each item is hand-assembled to your measurements, Ready to Wear items typically ship in 10-14 days. Designer pieces require 14-21 days, and Bridal Studio gowns require 6-8 weeks due to multiple scheduled muslin fittings.
                </AccordionItem>
                <AccordionItem title="Do you support rush commissions?">
                  Depending on studio volume, we can occasionally expedite custom tailoring. Please message us on WhatsApp or email us as early as possible to coordinate rush delivery.
                </AccordionItem>
              </Accordion>
            </div>
          </div>

        </div>
      </section>
    </StudioLayout>
  );
}
