import React from 'react';
import { StudioLayout } from '@/components/layout/StudioLayout';

export default function Returns() {
  return (
    <StudioLayout>
      <section className="py-16 md:py-24 bg-luxury-ivory">
        <div className="max-w-3xl mx-auto px-6 font-sans">
          <h1 className="font-serif text-3.5xl md:text-5xl text-luxury-charcoal mb-10 tracking-wide">Returns & Alterations</h1>
          
          <div className="space-y-6 text-sm text-luxury-grey-dark leading-relaxed font-light">
            <p>
              At Bee Design, we aim for absolute satisfaction and confidence. Because every piece is custom-tailored to your measurements, standard refunds are only supported on Ready to Wear collections. Custom creations are covered by our Alterations Promise.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">I. The Alterations Promise</h3>
            <p>
              If a custom design does not fit perfectly, our studio is dedicated to making it right. We offer complimentary fittings and alterations within 30 days of receiving your order. Contact our registry to arrange collection and pattern revision.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">II. Ready to Wear Returns</h3>
            <p>
              Standard capsule collections (Ready to Wear) can be returned within 14 days of delivery, provided they are unworn, undamaged, and inside their original garment boxes with tags attached.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">III. Initiation Process</h3>
            <p>
              To initiate a return or schedule an alteration fitting, please contact your dedicated studio registry consultant or email us at returns@bee-design.studio.
            </p>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
