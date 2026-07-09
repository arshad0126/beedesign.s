import React from 'react';
import Link from 'next/link';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <StudioLayout>
      <section className="min-h-[70vh] flex flex-col items-center justify-center bg-luxury-ivory text-center px-6">
        <div className="space-y-6 max-w-md">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold font-semibold">
            Pattern Error 404
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-luxury-charcoal tracking-wide">
            Off the Grid
          </h1>
          <p className="font-sans text-sm text-luxury-grey leading-relaxed font-light">
            This design path does not exist on our pattern board. Revisit our curated collections or co-create an outfit designed around you.
          </p>
          <div className="pt-6 flex justify-center gap-4">
            <Link href="/collections">
              <Button variant="primary">Explore Collections</Button>
            </Link>
            <Link href="/customize">
              <Button variant="outline">Customize Outfit</Button>
            </Link>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
