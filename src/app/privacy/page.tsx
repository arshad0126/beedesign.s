import React from 'react';
import { StudioLayout } from '@/components/layout/StudioLayout';

export default function Privacy() {
  return (
    <StudioLayout>
      <section className="py-16 md:py-24 bg-luxury-ivory">
        <div className="max-w-3xl mx-auto px-6 font-sans">
          <h1 className="font-serif text-3.5xl md:text-5xl text-luxury-charcoal mb-10 tracking-wide">Privacy Charter</h1>
          
          <div className="space-y-6 text-sm text-luxury-grey-dark leading-relaxed font-light">
            <p>
              At Bee Design, we respect your privacy as much as we value your trust. This Privacy Charter governs how we handle measurement profiles, design histories, and transaction data inside our luxury registry.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">I. Physical Measurement Profiles</h3>
            <p>
              Your sizing and fitting details are strictly private. They are utilized solely by our studio tailors and patternmakers to construct your custom paper blocks. We do not sell, share, or disclose physical specifications to third-party manufacturers.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">II. Co-Design History Logs</h3>
            <p>
              Visual inspirations, sketches, fabric preferences, and custom notes submitted to our Custom Design Studio are archived in your private client folder. This history is maintained solely to ensure consistency for future commissions.
            </p>

            <h3 className="font-serif text-xl text-luxury-charcoal pt-4">III. Security & Contact Records</h3>
            <p>
              Payment data is processed via secure, encrypted tokens. We collect contact info (name, phone, email) solely for fitting scheduling and shipping notifications. We do not engage in unsolicited marketing campaigns.
            </p>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
