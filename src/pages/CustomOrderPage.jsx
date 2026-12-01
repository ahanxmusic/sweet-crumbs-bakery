import React, { useMemo, useState } from 'react';
import {
  CakeSlice,
  Calendar,
  Check,
  CheckCircle2,
  ImagePlus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  CUSTOM_DESIGNS,
  CUSTOM_FLAVOURS,
  CUSTOM_SIZES,
} from '../data/bakeryData';
import { useStore } from '../context/StoreContext';

const getTomorrowDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

const TOMORROW_DATE = getTomorrowDate();

export default function CustomOrderPage() {
  const { addToCart, navigateTo, showToast } = useStore();

  const tomorrow = TOMORROW_DATE;

  const [flavourId, setFlavourId] = useState(CUSTOM_FLAVOURS[0].id);
  const [sizeId, setSizeId] = useState(CUSTOM_SIZES[1].id);
  const [designId, setDesignId] = useState(CUSTOM_DESIGNS[0].id);
  const [isEggless, setIsEggless] = useState(true);
  const [cakeMessage, setCakeMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(tomorrow);
  const [instructions, setInstructions] = useState('');
  const [referencePreview, setReferencePreview] = useState(null);
  const [referenceName, setReferenceName] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const selectedFlavour = CUSTOM_FLAVOURS.find((f) => f.id === flavourId);
  const selectedSize = CUSTOM_SIZES.find((s) => s.id === sizeId);
  const selectedDesign = CUSTOM_DESIGNS.find((d) => d.id === designId);

  const pricing = useMemo(() => {
    const base = selectedSize.basePrice;
    const flavourUpgrade = Math.round(selectedFlavour.extraPerKg * selectedSize.kg);
    const designFee = selectedDesign.fee;
    const egglessFee = isEggless ? 100 : 0;
    const total = base + flavourUpgrade + designFee + egglessFee;
    return { base, flavourUpgrade, designFee, egglessFee, total };
  }, [selectedFlavour, selectedSize, selectedDesign, isEggless]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      showToast('Please choose an image smaller than 8 MB', 'info');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setReferencePreview(reader.result);
      setReferenceName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustomToCart = (e) => {
    e.preventDefault();
    if (!deliveryDate) {
      showToast('Please choose a delivery date', 'info');
      return;
    }

    const customItem = {
      id: `custom-${flavourId}-${sizeId}-${designId}-${Date.now()}`,
      name: `Custom ${selectedFlavour.name}`,
      category: 'Custom Cake',
      price: pricing.total,
      weight: selectedSize.label.split(' (')[0],
      image: referencePreview || 'images/birthday-cake.jpg',
      customDetails: `${selectedDesign.name} • ${
        isEggless ? 'Eggless' : 'Classic'
      }${cakeMessage.trim() ? ` • "${cakeMessage.trim()}"` : ''} • Due ${deliveryDate}`,
      instructions: instructions.trim(),
    };

    addToCart(customItem, 1);
    navigateTo('cart');
  };

  const handleSendConsultation = () => {
    setInquirySent(true);
    showToast('Custom cake request submitted! Our head pastry chef will call you shortly.');
  };

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#EADBC8] bg-gradient-to-r from-[#F7D6E0]/55 via-[#FFF8F0] to-[#F5EBDC] p-7 sm:p-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#D66D8A]">
          <Sparkles className="h-3.5 w-3.5" /> Bespoke Cake Studio
        </span>
        <h1 className="font-display mt-2 text-4xl font-bold text-[#3D2314] sm:text-5xl">
          Design Your Dream Custom Cake
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5C3824] sm:text-base">
          Tailor every layer, buttercream finish, size, and celebration note. View an instant price estimate in ₹ and add your creation directly to your basket.
        </p>
      </div>

      <form
        onSubmit={handleAddCustomToCart}
        className="mt-10 grid gap-8 lg:grid-cols-12"
      >
        {/* Left Builder Controls */}
        <div className="space-y-8 lg:col-span-7">
          {/* 1. Flavour Selection */}
          <section className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              1. Select Sponge &amp; Filling Flavour
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {CUSTOM_FLAVOURS.map((f) => {
                const active = flavourId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFlavourId(f.id)}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                      active
                        ? 'border-[#3D2314] bg-[#F7D6E0]/45 shadow-2xs'
                        : 'border-[#EADBC8] bg-[#FFF8F0]/60 hover:border-[#C89552]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#3D2314]">{f.name}</p>
                      <p className="text-xs text-[#5C3824]">
                        +₹{f.extraPerKg}/kg craft blend
                      </p>
                    </div>
                    {active && (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3D2314] text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Size Selection */}
          <section className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              2. Choose Cake Size &amp; Servings
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {CUSTOM_SIZES.map((s) => {
                const active = sizeId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizeId(s.id)}
                    className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                      active
                        ? 'border-[#3D2314] bg-[#3D2314] text-[#FFF8F0]'
                        : 'border-[#EADBC8] bg-[#FFF8F0]/60 text-[#3D2314] hover:border-[#C89552]'
                    }`}
                  >
                    <p className="text-sm font-bold">{s.label}</p>
                    <p
                      className={`mt-1 text-xs ${
                        active ? 'text-[#F7D6E0]' : 'text-[#5C3824]'
                      }`}
                    >
                      Base ₹{s.basePrice.toLocaleString('en-IN')}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Design & Dietary */}
          <section className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              3. Cake Design &amp; Dietary Preference
            </h2>
            <div className="mt-4 space-y-2.5">
              {CUSTOM_DESIGNS.map((d) => {
                const active = designId === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDesignId(d.id)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition cursor-pointer ${
                      active
                        ? 'border-[#3D2314] bg-[#F7D6E0]/45'
                        : 'border-[#EADBC8] bg-[#FFF8F0]/60 hover:border-[#C89552]'
                    }`}
                  >
                    <span className="text-sm font-bold text-[#3D2314]">{d.name}</span>
                    <span className="text-xs font-semibold text-[#5C3824]">
                      +₹{d.fee}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {[
                { label: '100% Eggless (+₹100)', value: true },
                { label: 'Classic Recipe (With Egg)', value: false },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setIsEggless(opt.value)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    isEggless === opt.value
                      ? 'border-[#3D2314] bg-[#3D2314] text-[#FFF8F0]'
                      : 'border-[#EADBC8] bg-white text-[#5C3824]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>

          {/* 4. Message, Date, Reference Photo & Instructions */}
          <section className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              4. Personalize &amp; Upload Inspiration
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  Message on Cake
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g. Happy 25th Birthday Riya!"
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                  <Calendar className="h-3.5 w-3.5 text-[#C89552]" />
                  Delivery Date
                </label>
                <input
                  type="date"
                  min={tomorrow}
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  required
                  className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                />
              </div>
            </div>

            {/* Reference Image Upload */}
            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                Reference Image Upload (Optional)
              </label>

              {referencePreview ? (
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] p-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={referencePreview}
                      alt="Uploaded cake reference"
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#3D2314]">
                        {referenceName}
                      </p>
                      <p className="text-[11px] text-[#235D3A]">
                        Reference photo attached
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setReferencePreview(null);
                      setReferenceName('');
                    }}
                    className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-red-600 shadow-2xs hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DFCBB6] bg-[#FFF8F0]/70 px-4 py-6 text-center transition hover:border-[#D66D8A] hover:bg-[#F7D6E0]/20">
                  <ImagePlus className="h-7 w-7 text-[#C89552]" />
                  <span className="mt-2 text-xs font-bold text-[#3D2314]">
                    Click to upload inspiration sketch or cake photo
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#5C3824]/75">
                    PNG, JPG or WEBP up to 8 MB
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Special Instructions */}
            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                Special Instructions / Color Palette / Allergies
              </label>
              <textarea
                rows={3}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Tell us about colour themes, nut allergies, less sugar preference, or delivery timing..."
                className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
              />
            </div>
          </section>
        </div>

        {/* Right Sticky Summary & Live Price Estimate */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-lg sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
                <CakeSlice className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#3D2314]">
                  Live Cake Estimate
                </h2>
                <p className="text-xs text-[#5C3824]">
                  Real-time transparent pricing
                </p>
              </div>
            </div>

            {/* Visual Preview Card */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#EADBC8] bg-[#FFF8F0]">
              <div className="relative h-44 w-full bg-[#F5EBDC]">
                <img
                  src={referencePreview || 'images/wedding-cake.jpg'}
                  alt="Custom cake preview"
                  className="h-full w-full object-cover"
                />
                {cakeMessage.trim() && (
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#FFF8F0]/95 px-3 py-2 text-center shadow-md backdrop-blur-xs">
                    <span className="font-display text-base font-bold italic text-[#3D2314]">
                      “{cakeMessage.trim()}”
                    </span>
                  </div>
                )}
              </div>
              <div className="space-y-1.5 p-4 text-xs text-[#5C3824]">
                <p>
                  <strong className="text-[#3D2314]">Flavour:</strong>{' '}
                  {selectedFlavour.name}
                </p>
                <p>
                  <strong className="text-[#3D2314]">Size:</strong>{' '}
                  {selectedSize.label}
                </p>
                <p>
                  <strong className="text-[#3D2314]">Artistry:</strong>{' '}
                  {selectedDesign.name} ({isEggless ? 'Eggless' : 'Classic'})
                </p>
                <p>
                  <strong className="text-[#3D2314]">Delivery Date:</strong>{' '}
                  {deliveryDate}
                </p>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="mt-5 space-y-2 border-t border-[#F5EBDC] pt-4 text-sm">
              <div className="flex justify-between text-[#5C3824]">
                <span>Base Size ({selectedSize.id})</span>
                <span>₹{pricing.base.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#5C3824]">
                <span>Flavour Craft ({selectedSize.kg} kg)</span>
                <span>+₹{pricing.flavourUpgrade.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#5C3824]">
                <span>Design &amp; Piping Artistry</span>
                <span>+₹{pricing.designFee.toLocaleString('en-IN')}</span>
              </div>
              {pricing.egglessFee > 0 && (
                <div className="flex justify-between text-[#5C3824]">
                  <span>100% Eggless Preparation</span>
                  <span>+₹{pricing.egglessFee}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#EADBC8] pt-3 text-xl font-bold text-[#3D2314]">
                <span>Estimated Total</span>
                <span>₹{pricing.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3D2314] py-4 text-sm font-bold text-[#FFF8F0] shadow-md transition hover:bg-[#5C3824] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add Custom Cake to Cart</span>
              </button>

              {inquirySent ? (
                <div className="flex items-center gap-2 rounded-2xl bg-[#E9F5EB] p-3.5 text-xs font-semibold text-[#235D3A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Consultation received! Our chef will reach out within 2 hours.
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleSendConsultation}
                  className="w-full rounded-full border border-[#3D2314] py-3 text-xs font-bold text-[#3D2314] transition hover:bg-[#F7D6E0]/50 cursor-pointer"
                >
                  Request Free Chef Callback Instead
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
