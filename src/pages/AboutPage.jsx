import React from 'react';
import { Award, Croissant, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AboutPage() {
  const { navigateTo } = useStore();

  const pillars = [
    {
      icon: Leaf,
      title: 'Zero Preservatives, Pure Butter',
      desc: 'We churn every buttercream and laminate every croissant exclusively with cultured dairy butter, organic cream, and stone-milled flour.',
    },
    {
      icon: Sparkles,
      title: 'Belgian Couverture & Whole Pods',
      desc: 'From 70% single-origin dark chocolate ganache to hand-scraped Madagascar vanilla beans, every crumb reflects honest ingredients.',
    },
    {
      icon: Award,
      title: 'Small-Batch Dawn Baking',
      desc: 'Our ovens ignite at 4:30 AM daily so every sourdough boule, tartlet, and birthday sponge reaches your table at peak freshness.',
    },
    {
      icon: HeartHandshake,
      title: 'Crafted For Your Milestones',
      desc: 'Whether it is an intimate tea-time box or a three-tier floral wedding centerpiece, our pastry studio treats every order as heirloom art.',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Story Hero */}
      <section className="bg-[#F5EBDC]/70 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#D66D8A]">
              <Croissant className="h-4 w-4" /> Our Sweet Story
            </span>
            <h1 className="font-display mt-2 text-4xl font-bold leading-tight text-[#3D2314] sm:text-5xl">
              Born From a Grandmother’s Oven &amp; Parisian Craft
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C3824]">
              Sweet Crumbs Bakery began in 2018 as a cozy 300-square-foot kitchen in Bandra West, fueled by Founder &amp; Head Pastry Chef Rhea Deshmukh’s dream of uniting warm Indian celebratory flavours with classical French patisserie precision.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5C3824]">
              What started with six butter cakes a day has blossomed into Mumbai’s beloved boutique bakery — yet our ritual remains unchanged: slow 36-hour sourdough fermentation, real seasonal strawberries, and warm smiles across the counter every morning.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateTo('menu', { category: 'All' })}
                className="rounded-full bg-[#3D2314] px-7 py-3.5 text-sm font-bold text-[#FFF8F0] transition hover:bg-[#5C3824] cursor-pointer"
              >
                Explore Our Menu
              </button>
              <button
                type="button"
                onClick={() => navigateTo('custom-order')}
                className="rounded-full border border-[#3D2314] bg-white px-7 py-3.5 text-sm font-bold text-[#3D2314] transition hover:bg-[#F7D6E0] cursor-pointer"
              >
                Book a Custom Cake
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl">
            <img
              src="images/about-bakery.jpg"
              alt="Pastry chef piping buttercream in the Sweet Crumbs Bakery studio"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89552]">
            Why Sweet Crumbs
          </span>
          <h2 className="font-display mt-1 text-3xl font-bold text-[#3D2314] sm:text-4xl">
            The Ingredients &amp; Passion Behind Every Crumb
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-[#3D2314]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C3824]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
