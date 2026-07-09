'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowLeft, Upload, Check, Scissors, Brush, Shirt } from 'lucide-react';
import { StudioLayout } from '@/components/layout/StudioLayout';
import { Button } from '@/components/ui/Button';
import { api } from '@/services/api';

const SILHOUETTES = [
  { id: 'trench', name: 'The Aurelia Trench', desc: 'Unstructured double-crepe drape', category: 'coat' },
  { id: 'suit', name: 'The Sienna Suit', desc: 'Tailored double-breasted structure', category: 'suit' },
  { id: 'gown', name: 'The Elysian Gown', desc: 'Corset bodice and flowing skirt', category: 'gown' },
  { id: 'cocktail', name: 'The Helena Cowl', desc: 'Asymmetric bias-cut satin drape', category: 'dress' },
  { id: 'bespoke', name: 'Bespoke Design', desc: 'Draft an original paper pattern', category: 'custom' },
];

const FABRICS = [
  { id: 'silk', name: 'Mulberry Silk Crepe', desc: '40mm heavy weight, high luster' },
  { id: 'mikado', name: 'Italian Silk Mikado', desc: 'Crisp structure, premium bridal weave' },
  { id: 'linen', name: 'Belgian Linen-Silk', desc: 'Breathable texture with structural body' },
  { id: 'velvet', name: 'Midnight Silk Velvet', desc: 'Rich pile, liquid-like drape' },
];

const COLORS = [
  { name: 'Soft Ivory', hex: '#FAF9F6' },
  { name: 'Champagne Beige', hex: '#F5EFEB' },
  { name: 'Warm Charcoal', hex: '#2A2724' },
  { name: 'Antique Gold Accent', hex: '#C5A880' },
  { name: 'Midnight Navy', hex: '#1C2434' },
];

const NECKLINES = ['Classic Cowl', 'Structured High Collar', 'Off-the-Shoulder Portrait', 'Architectural V-Neck', 'Artisan Sweetheart'];
const SLEEVES = ['Classic Sleeveless', 'Delicate Cap Sleeves', 'Tailored Long Sleeves', 'Dramatic Floor-length Cape Sleeves'];
const EMBROIDERIES = [
  { id: 'none', name: 'Minimal & Clean', desc: 'Focus on raw drape and seams' },
  { id: 'pearl', name: 'Freshwater Seed Pearls', desc: 'Delicate hand-sewn pearl clusters' },
  { id: 'zardozi', name: 'Gold Zardozi Threadwork', desc: 'Heavy antique gold wire detailing' },
  { id: 'floral', name: 'Hand-painted Flora', desc: 'Floating silk paints on organza' },
];

function CustomizeStudioContent() {
  const searchParams = useSearchParams();
  
  // Customization Wizard States
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    silhouette: '',
    fabric: '',
    color: 'Soft Ivory',
    neckline: '',
    sleeves: '',
    embroidery: 'none',
    customNotes: '',
    inspirationUploaded: false,
  });

  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Pre-load parameters if redirected from product page
  useEffect(() => {
    const styleParam = searchParams.get('style');
    const fabricParam = searchParams.get('fabric');
    if (styleParam) {
      const matchedSil = SILHOUETTES.find(s => styleParam.includes(s.name) || s.name.includes(styleParam));
      setSelections(prev => ({
        ...prev,
        silhouette: matchedSil ? matchedSil.id : 'bespoke',
        fabric: fabricParam ? 'linen' : prev.fabric, // simple mapping for demonstration
      }));
    }
  }, [searchParams]);

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 5));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSelect = (field: string, value: string) => {
    setSelections((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelections((prev) => ({ ...prev, inspirationUploaded: true }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const mappedData = {
      name: customerInfo.name,
      email: customerInfo.email,
      phone: customerInfo.phone,
      color: selections.color,
      fabric: FABRICS.find((f) => f.id === selections.fabric)?.name || selections.fabric || 'Bespoke',
      neckline: selections.neckline || 'Bespoke',
      sleeves: selections.sleeves || 'Bespoke',
      embroidery: EMBROIDERIES.find((e) => e.id === selections.embroidery)?.name || selections.embroidery || 'None',
      notes: `Silhouette: ${SILHOUETTES.find((s) => s.id === selections.silhouette)?.name}. Notes: ${selections.customNotes}`,
    };

    await api.submitCustomizationRequest(mappedData);
    setSubmitting(false);
    setSuccess(true);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Shirt className="w-5 h-5 text-luxury-gold" />
              <h3 className="font-serif text-2xl text-luxury-charcoal">I. Choose Silhouette Inspiration</h3>
            </div>
            <p className="font-sans text-sm text-luxury-grey leading-relaxed">
              Select an archetype shape to begin customizing, or select Bespoke to upload your own design boards and sketch details.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {SILHOUETTES.map((sil) => (
                <button
                  key={sil.id}
                  type="button"
                  onClick={() => handleSelect('silhouette', sil.id)}
                  className={`text-left p-6 border focus:outline-none transition-all duration-300 ${
                    selections.silhouette === sil.id
                      ? 'border-luxury-gold bg-luxury-beige/30'
                      : 'border-luxury-grey-light hover:border-luxury-charcoal bg-transparent'
                  }`}
                >
                  <h4 className="font-serif text-lg text-luxury-charcoal flex justify-between items-center">
                    <span>{sil.name}</span>
                    {selections.silhouette === sil.id && <Check className="w-4 h-4 text-luxury-gold" />}
                  </h4>
                  <p className="font-sans text-xs text-luxury-grey mt-2">{sil.desc}</p>
                </button>
              ))}
            </div>

            {/* Sketch upload box */}
            <div className="border border-dashed border-luxury-grey/40 p-8 text-center bg-transparent mt-6">
              <input
                type="file"
                id="file-upload"
                onChange={handleImageUpload}
                className="hidden"
                accept="image/*"
              />
              <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center space-y-2">
                <Upload className="w-8 h-8 text-luxury-gold mb-1" />
                <span className="font-sans text-sm text-luxury-charcoal font-medium">Upload custom sketches or inspirations</span>
                <span className="font-sans text-[11px] text-luxury-grey">PNG, JPG up to 10MB</span>
                {selections.inspirationUploaded && (
                  <span className="font-sans text-xs text-green-600 font-semibold pt-2 flex items-center gap-1.5 justify-center">
                    <Check className="w-3.5 h-3.5" /> Sketch uploaded successfully
                  </span>
                )}
              </label>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Brush className="w-5 h-5 text-luxury-gold" />
              <h3 className="font-serif text-2xl text-luxury-charcoal">II. Choose Fabric & Color</h3>
            </div>
            <p className="font-sans text-sm text-luxury-grey leading-relaxed">
              We source materials from premier mills. Choose a fabric grade and select from our luxury neutral color palette.
            </p>
            
            {/* Fabric options */}
            <div className="space-y-3 pt-2">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey block mb-2">Fabric Choice</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FABRICS.map((fabric) => (
                  <button
                    key={fabric.id}
                    type="button"
                    onClick={() => handleSelect('fabric', fabric.id)}
                    className={`text-left p-4 border focus:outline-none transition-all duration-300 ${
                      selections.fabric === fabric.id
                        ? 'border-luxury-gold bg-luxury-beige/30'
                        : 'border-luxury-grey-light hover:border-luxury-charcoal bg-transparent'
                    }`}
                  >
                    <h4 className="font-serif text-base text-luxury-charcoal flex justify-between items-center">
                      <span>{fabric.name}</span>
                      {selections.fabric === fabric.id && <Check className="w-4 h-4 text-luxury-gold" />}
                    </h4>
                    <p className="font-sans text-[11px] text-luxury-grey mt-1">{fabric.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Colors picker */}
            <div className="pt-4 space-y-3">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey block mb-2">
                Color Palette: {selections.color}
              </label>
              <div className="flex space-x-4">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => handleSelect('color', color.name)}
                    className={`w-10 h-10 rounded-full border focus:outline-none relative transition-transform duration-300 ${
                      selections.color === color.name ? 'scale-110 border-luxury-gold' : 'border-luxury-grey-light'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selections.color === color.name && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <Check className={`w-4 h-4 ${color.name === 'Soft Ivory' || color.name === 'Champagne Beige' ? 'text-luxury-charcoal' : 'text-luxury-ivory'}`} />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Scissors className="w-5 h-5 text-luxury-gold" />
              <h3 className="font-serif text-2xl text-luxury-charcoal">III. Neckline & Sleeve Details</h3>
            </div>
            <p className="font-sans text-sm text-luxury-grey leading-relaxed">
              Define the neckline framing and sleeve proportions to suit your style.
            </p>
            
            {/* Neckline select */}
            <div className="space-y-2 pt-2">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Neckline Framing</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {NECKLINES.map((neck) => (
                  <button
                    key={neck}
                    type="button"
                    onClick={() => handleSelect('neckline', neck)}
                    className={`p-3 text-xs tracking-wide uppercase border text-center focus:outline-none transition-all duration-300 ${
                      selections.neckline === neck
                        ? 'border-luxury-gold bg-luxury-beige/30 text-luxury-gold font-semibold'
                        : 'border-luxury-grey-light text-luxury-charcoal hover:border-luxury-charcoal bg-transparent'
                    }`}
                  >
                    {neck}
                  </button>
                ))}
              </div>
            </div>

            {/* Sleeve select */}
            <div className="space-y-2 pt-4">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Sleeve Length & Proportions</label>
              <div className="grid grid-cols-2 gap-3">
                {SLEEVES.map((sleeve) => (
                  <button
                    key={sleeve}
                    type="button"
                    onClick={() => handleSelect('sleeves', sleeve)}
                    className={`p-3 text-xs tracking-wide uppercase border text-center focus:outline-none transition-all duration-300 ${
                      selections.sleeves === sleeve
                        ? 'border-luxury-gold bg-luxury-beige/30 text-luxury-gold font-semibold'
                        : 'border-luxury-grey-light text-luxury-charcoal hover:border-luxury-charcoal bg-transparent'
                    }`}
                  >
                    {sleeve}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-luxury-gold" />
              <h3 className="font-serif text-2xl text-luxury-charcoal">IV. Embellishment & Fitting Notes</h3>
            </div>
            <p className="font-sans text-sm text-luxury-grey leading-relaxed">
              Select embroidery options hand-crafted in our studio, and add any specific design or timing notes.
            </p>
            
            {/* Embroidery choice */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {EMBROIDERIES.map((emb) => (
                <button
                  key={emb.id}
                  type="button"
                  onClick={() => handleSelect('embroidery', emb.id)}
                  className={`text-left p-4 border focus:outline-none transition-all duration-300 ${
                    selections.embroidery === emb.id
                      ? 'border-luxury-gold bg-luxury-beige/30'
                      : 'border-luxury-grey-light hover:border-luxury-charcoal bg-transparent'
                  }`}
                >
                  <h4 className="font-serif text-base text-luxury-charcoal flex justify-between items-center">
                    <span>{emb.name}</span>
                    {selections.embroidery === emb.id && <Check className="w-4 h-4 text-luxury-gold" />}
                  </h4>
                  <p className="font-sans text-[11px] text-luxury-grey mt-1">{emb.desc}</p>
                </button>
              ))}
            </div>

            {/* Custom Notes */}
            <div className="flex flex-col space-y-1 pt-4">
              <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Custom Specifications</label>
              <textarea
                rows={3}
                value={selections.customNotes}
                onChange={(e) => setSelections({ ...selections, customNotes: e.target.value })}
                placeholder="Describe your design intent, exact lengths, fit preferences, or custom sizing notes..."
                className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold placeholder:text-luxury-grey/50"
              />
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="mb-2">
              <h3 className="font-serif text-2xl text-luxury-charcoal">V. Confirm Atelier Booking</h3>
            </div>
            <p className="font-sans text-sm text-luxury-grey leading-relaxed">
              Review your customized configuration. Provide your contact details to submit this request to our master patternmakers.
            </p>

            {/* Selections Summary */}
            <div className="border border-luxury-grey-light p-5 space-y-3 bg-luxury-beige/10">
              <h4 className="font-serif text-base text-luxury-charcoal border-b border-luxury-grey-light pb-2">Your Specifications</h4>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-sans">
                <span className="text-luxury-grey uppercase">Silhouette:</span>
                <span className="text-luxury-charcoal font-medium">
                  {SILHOUETTES.find((s) => s.id === selections.silhouette)?.name || 'Not Chosen'}
                </span>
                
                <span className="text-luxury-grey uppercase">Fabric:</span>
                <span className="text-luxury-charcoal font-medium">
                  {FABRICS.find((f) => f.id === selections.fabric)?.name || 'Not Chosen'}
                </span>

                <span className="text-luxury-grey uppercase">Color:</span>
                <span className="text-luxury-charcoal font-medium">{selections.color}</span>

                <span className="text-luxury-grey uppercase">Neckline:</span>
                <span className="text-luxury-charcoal font-medium">{selections.neckline || 'Not Chosen'}</span>

                <span className="text-luxury-grey uppercase">Sleeves:</span>
                <span className="text-luxury-charcoal font-medium">{selections.sleeves || 'Not Chosen'}</span>

                <span className="text-luxury-grey uppercase">Embroidery:</span>
                <span className="text-luxury-charcoal font-medium">
                  {EMBROIDERIES.find((e) => e.id === selections.embroidery)?.name}
                </span>
              </div>
            </div>

            {/* Customer form */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col space-y-1">
                <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Your Name</label>
                <input
                  type="text"
                  required
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1">
                  <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Email Address</label>
                  <input
                    type="email"
                    required
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                  />
                </div>
                <div className="flex flex-col space-y-1">
                  <label className="font-sans text-xs tracking-wider uppercase text-luxury-grey">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="border border-luxury-grey-light bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:border-luxury-gold"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="py-16 md:py-24 bg-luxury-ivory">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Success screen */}
        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 space-y-6 border border-luxury-grey-light p-8 bg-luxury-beige/10"
          >
            <div className="w-16 h-16 rounded-full bg-green-50 mx-auto flex items-center justify-center text-green-600 border border-green-200">
              <Check className="w-8 h-8" />
            </div>
            <h1 className="font-serif text-3xl md:text-4xl text-luxury-charcoal">Design Submitted to Atelier</h1>
            <p className="font-sans text-sm text-luxury-grey max-w-lg mx-auto leading-relaxed font-light">
              Thank you, {customerInfo.name}. We have logged your design specifications. A master patterns designer will review your measurements and call you within 24 hours to schedule your fabric draping session.
            </p>
            <div className="pt-6">
              <Button variant="outline" onClick={() => {
                setStep(1);
                setSuccess(false);
                setSelections({
                  silhouette: '',
                  fabric: '',
                  color: 'Soft Ivory',
                  neckline: '',
                  sleeves: '',
                  embroidery: 'none',
                  customNotes: '',
                  inspirationUploaded: false,
                });
              }}>
                Start Another Design
              </Button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* Header */}
            <div className="text-center">
              <span className="font-sans text-xs tracking-widest uppercase text-luxury-gold font-semibold mb-2 block">
                Bespoke Atelier
              </span>
              <h1 className="font-serif text-4xl md:text-5xl text-luxury-charcoal tracking-wide">
                Custom Design Studio
              </h1>
              <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4 mb-6" />
              
              {/* Wizard Steps indicator */}
              <div className="flex justify-between items-center max-w-md mx-auto">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div key={s} className="flex items-center flex-1 last:flex-none">
                    <button
                      type="button"
                      onClick={() => s < step && setStep(s)}
                      disabled={s >= step}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center font-sans text-xs font-semibold transition-all duration-300 ${
                        s === step
                          ? 'border-luxury-gold bg-luxury-gold text-luxury-charcoal shadow-md'
                          : s < step
                          ? 'border-luxury-charcoal bg-luxury-charcoal text-luxury-ivory cursor-pointer'
                          : 'border-luxury-grey-light text-luxury-grey cursor-not-allowed'
                      }`}
                    >
                      {s}
                    </button>
                    {s < 5 && (
                      <div
                        className={`h-[1px] flex-grow mx-2 transition-colors duration-300 ${
                          s < step ? 'bg-luxury-charcoal' : 'bg-luxury-grey-light'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            <div className="min-h-[400px] border border-luxury-grey-light/60 p-6 md:p-10 bg-transparent">
              <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between pt-4 border-t border-luxury-grey-light/50">
              <Button
                type="button"
                variant="ghost"
                onClick={handlePrev}
                disabled={step === 1}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>

              {step < 5 ? (
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleNext}
                  disabled={
                    (step === 1 && !selections.silhouette) ||
                    (step === 2 && !selections.fabric) ||
                    (step === 3 && (!selections.neckline || !selections.sleeves))
                  }
                  className="flex items-center gap-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="gold"
                  isLoading={submitting}
                  disabled={!customerInfo.name || !customerInfo.email || !customerInfo.phone}
                >
                  Confirm & Request Tailoring
                </Button>
              )}
            </div>

          </form>
        )}

      </div>
    </section>
  );
}

export default function CustomizeStudio() {
  return (
    <StudioLayout>
      <Suspense fallback={
        <div className="py-24 text-center font-serif text-xl text-luxury-grey">
          Preparing Tailoring Desk...
        </div>
      }>
        <CustomizeStudioContent />
      </Suspense>
    </StudioLayout>
  );
}
