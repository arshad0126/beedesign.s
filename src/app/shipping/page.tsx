import React from 'react';
import { StudioLayout } from '@/components/layout/StudioLayout';

export default function Shipping() {
  return (
    <StudioLayout>
      <section className="py-16 md:py-24 bg-luxury-ivory">
        <div className="max-w-3xl mx-auto px-6 font-sans">
          <h1 className="font-serif text-3.5xl md:text-5xl text-luxury-charcoal mb-10 tracking-wide">Shipping & Logistics</h1>
          
          <div className="space-y-6 text-sm text-luxury-grey-dark leading-relaxed font-light">
            <p>
              Since each garment at Bee Design is individually tailored, our logistics reflect the meticulous assembly times of our atelier. We do not support bulk express shipping.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">I. Tailoring and Lead Times</h3>
            <p>
              Lead times represent the period needed to draft patterns, cut fabrics, and stitch details:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Ready to Wear:</strong> Tailored and prepared in 10-14 business days.</li>
              <li><strong>Designer Pieces:</strong> Assembled in 14-21 business days.</li>
              <li><strong>Bridal Gowns:</strong> Require 6-8 weeks, coordinating with specific fittings.</li>
            </ul>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">II. Global Delivery</h3>
            <p>
              Once completed, all packages are dispatched via carbon-neutral luxury couriers (DHL Express, FedEx) with full tracking and signature requirements. We ship globally.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">III. Customs and Import Duties</h3>
            <p>
              Depending on your country of residence, import duties or taxes may apply. Our studio registry will contact you to coordinate duty coverage options prior to dispatch.
            </p>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
