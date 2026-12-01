import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Croissant,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { navigateTo, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the Sweet Crumbs Oven Club!');
  };

  return (
    <footer className="border-t border-[#EADBC8] bg-[#26140A] text-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
                <Croissant className="h-6 w-6" />
              </span>
              <div>
                <span className="font-display block text-2xl font-bold leading-none text-[#FFF8F0]">
                  Sweet Crumbs
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C89552]">
                  Artisan Bakery
                </span>
              </div>
            </button>
            <p className="mt-4 text-sm leading-relaxed text-[#EADBC8]/85">
              Handcrafted celebration cakes, 72-hour French viennoiserie, and small-batch Belgian chocolates baked fresh every dawn in Bandra West, Mumbai.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: Camera, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Share2, label: 'Facebook', href: 'https://facebook.com' },
                { icon: Globe, label: 'Website', href: 'https://x.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5C3824] bg-[#3D2314] text-[#F7D6E0] transition hover:border-[#F7D6E0] hover:bg-[#F7D6E0] hover:text-[#3D2314]"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-xl font-bold text-[#FFF8F0]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EADBC8]/85">
              {[
                { label: 'Home', page: 'home' },
                { label: 'About Us', page: 'about' },
                { label: 'Our Full Menu', page: 'menu', category: 'All' },
                { label: 'Celebration Cakes', page: 'menu', category: 'Birthday Cakes' },
                { label: 'Custom Cake Orders', page: 'custom-order' },
                { label: 'Contact & Visit Us', page: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo(
                        link.page,
                        link.category ? { category: link.category } : {}
                      )
                    }
                    className="transition hover:text-[#F7D6E0] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-xl font-bold text-[#FFF8F0]">
              Visit & Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EADBC8]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B5C8]" />
                <span>14 Roseberry Lane, Chapel Road, Bandra West, Mumbai 400050</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F2B5C8]" />
                <a href="tel:+919820451234" className="hover:text-[#F7D6E0]">
                  +91 98204 51234
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F2B5C8]" />
                <a
                  href="mailto:hello@sweetcrumbsbakery.in"
                  className="hover:text-[#F7D6E0]"
                >
                  hello@sweetcrumbsbakery.in
                </a>
              </li>
              <li className="pt-1 text-xs text-[#C89552]">
                Open Daily: 7:30 AM – 10:30 PM
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-xl font-bold text-[#FFF8F0]">
              Fresh From The Oven
            </h3>
            <p className="mt-4 text-sm text-[#EADBC8]/85">
              Subscribe for weekend pastry drops, seasonal cake tastings, and exclusive 15% treats.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#C89552]/40 bg-[#3D2314] p-3.5 text-xs text-[#F7D6E0]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>You’re subscribed! Watch your inbox for warm surprises.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="rounded-full border border-[#5C3824] bg-[#3D2314] px-4 py-2.5 text-sm text-[#FFF8F0] placeholder-[#EADBC8]/50 outline-none focus:border-[#F2B5C8]"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#F7D6E0] px-5 py-2.5 text-sm font-bold text-[#3D2314] transition hover:bg-white cursor-pointer"
                >
                  <span>Subscribe</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#3D2314] pt-7 text-xs text-[#EADBC8]/70 sm:flex-row">
          <p>© {CURRENT_YEAR} Sweet Crumbs Bakery. All rights reserved.</p>
          <p>Baked with pure butter, love &amp; Belgian couverture in Mumbai.</p>
        </div>
      </div>
    </footer>
  );
}
