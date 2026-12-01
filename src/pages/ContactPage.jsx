import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Custom Cake Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill out your name, email, and message', 'info');
      return;
    }
    setSubmitted(true);
    showToast('Message sent! We will reply shortly.');
  };

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#EADBC8] bg-gradient-to-r from-[#F5EBDC] via-[#FFF8F0] to-[#F7D6E0]/55 p-7 sm:p-10">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89552]">
          We’d Love to Hear From You
        </span>
        <h1 className="font-display mt-2 text-4xl font-bold text-[#3D2314] sm:text-5xl">
          Visit or Contact Sweet Crumbs Bakery
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5C3824] sm:text-base">
          Drop by our Bandra West patisserie for warm pastries and coffee, or message us for bulk corporate gifting, wedding tastings, and bespoke orders.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Contact Details + Map Placeholder */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs sm:p-7">
            <h2 className="font-display text-2xl font-bold text-[#3D2314]">
              Patisserie Details
            </h2>
            <div className="mt-5 space-y-4 text-sm text-[#5C3824]">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-[#3D2314]">Bakery Location</p>
                  <p>14 Roseberry Lane, Chapel Road, Bandra West, Mumbai 400050</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-[#3D2314]">Phone Number</p>
                  <a href="tel:+919820451234" className="hover:text-[#D66D8A]">
                    +91 98204 51234
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-[#3D2314]">Email Address</p>
                  <a
                    href="mailto:hello@sweetcrumbsbakery.in"
                    className="hover:text-[#D66D8A]"
                  >
                    hello@sweetcrumbsbakery.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-[#3D2314]">Business Opening Hours</p>
                  <p>Mon – Fri: 7:30 AM – 10:00 PM</p>
                  <p>Sat – Sun: 7:30 AM – 11:00 PM</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919820451234?text=Hello%20Sweet%20Crumbs%20Bakery!%20I%20would%20like%20to%20inquire%20about%20an%20order."
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Google Maps Integration Placeholder */}
          <div className="overflow-hidden rounded-3xl border border-[#EADBC8] bg-white shadow-xs">
            <div className="relative flex h-64 flex-col items-center justify-center bg-[#F5EBDC] p-6 text-center">
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'radial-gradient(#C89552 1.2px, transparent 1.2px)',
                  backgroundSize: '20px 20px',
                }}
              />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#3D2314] text-[#F7D6E0] shadow-lg">
                <MapPin className="h-7 w-7" />
              </span>
              <h3 className="font-display relative mt-3 text-xl font-bold text-[#3D2314]">
                Sweet Crumbs Bakery — Bandra West
              </h3>
              <p className="relative mt-1 text-xs text-[#5C3824]">
                Google Maps Pin: 19.0596° N, 72.8295° E &bull; Chapel Road
              </p>
              <a
                href="https://maps.google.com/?q=Bandra+West+Mumbai"
                target="_blank"
                rel="noreferrer"
                className="relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#3D2314] shadow-xs transition hover:bg-[#F7D6E0]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#EADBC8] bg-white p-7 shadow-xs sm:p-10">
            <h2 className="font-display text-3xl font-bold text-[#3D2314]">
              Send Us a Message
            </h2>
            <p className="mt-1.5 text-sm text-[#5C3824]">
              Questions about eggless options, corporate dessert boxes, or wedding cake tastings? Write to us below.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-3xl border border-[#235D3A]/20 bg-[#E9F5EB] p-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#235D3A]" />
                <h3 className="font-display mt-3 text-2xl font-bold text-[#3D2314]">
                  Thank You, {form.name}!
                </h3>
                <p className="mt-2 text-sm text-[#5C3824]">
                  We’ve received your message regarding <strong>{form.subject}</strong> and will reply to <strong>{form.email}</strong> within a few hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      phone: '',
                      subject: 'Custom Cake Inquiry',
                      message: '',
                    });
                  }}
                  className="mt-6 rounded-full bg-[#3D2314] px-6 py-2.5 text-xs font-bold text-[#FFF8F0] cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Meera Kapoor"
                      className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="meera@example.com"
                      className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98200 11223"
                      className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                      Subject
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                    >
                      <option>Custom Cake Inquiry</option>
                      <option>Wedding Tasting Appointment</option>
                      <option>Corporate &amp; Party Hampers</option>
                      <option>Order Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D2314]">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your celebration date, guest count, or questions..."
                    className="w-full rounded-2xl border border-[#EADBC8] bg-[#FFF8F0] px-4 py-3 text-sm text-[#3D2314] outline-none focus:border-[#C89552]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3D2314] py-4 text-sm font-bold text-[#FFF8F0] shadow-md transition hover:bg-[#5C3824] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
