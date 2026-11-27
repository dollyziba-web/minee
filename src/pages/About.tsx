import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Diamond, ShieldCheck, Heart, UserCheck, Star, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    {
      title: 'Elegance',
      description: 'Poise and sophistication in every line, seam, and contour.',
      icon: Sparkles
    },
    {
      title: 'Quality',
      description: 'Uncompromising fabric selection, structural integrity, and exquisite finishing.',
      icon: Diamond
    },
    {
      title: 'Individuality',
      description: 'Celebrating the distinct personality and sovereign grace of every woman.',
      icon: Heart
    },
    {
      title: 'Confidence',
      description: 'Empowering women to command every room with effortless presence.',
      icon: UserCheck
    },
    {
      title: 'Customer Satisfaction',
      description: 'Personalised white-glove concierge attention from discovery to delivery.',
      icon: Star
    }
  ];

  return (
    <div className="bg-luxe-ivory min-h-screen">
      
      {/* Editorial Hero */}
      <section className="relative py-20 lg:py-28 bg-luxe-black text-luxe-ivory overflow-hidden border-b border-luxe-gold/30">
        <div className="absolute inset-0 opacity-40">
          <img
            src="/images/editorial/about_hero.jpg"
            alt="Zinat Luxe Atelier"
            className="w-full h-full object-cover object-center filter grayscale contrast-125"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-luxe-black via-luxe-black/85 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs uppercase tracking-luxury text-luxe-gold font-semibold block">
              THE MAISON & PHILOSOPHY
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
              THE STORY BEHIND THE STYLE
            </h1>
            <div className="w-16 h-[1.5px] bg-luxe-gold my-4" />
            <p className="text-base sm:text-lg text-luxe-ivory/80 font-light leading-relaxed">
              Discover the vision, passion and philosophy that define Zinat Luxe.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE & OUR STORY */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-8">
            {/* WHO WE ARE */}
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block">
                WHO WE ARE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-luxe-black font-normal leading-tight">
                A Curated Destination for Modern Feminine Sophistication
              </h2>
              <div className="w-12 h-[1px] bg-luxe-gold" />
              <p className="text-base text-luxe-black/80 font-light leading-relaxed">
                ZINAT LUXE is a premium women's fashion boutique based in Nigeria, offering thoughtfully selected high-end clothing, dramatic couture dresses, tailored two-piece outfits, corporate power wear, luxury handbags, designer heels and statement accessories.
              </p>
            </div>

            {/* OUR STORY */}
            <div className="space-y-4 pt-4 border-t border-luxe-black/10">
              <span className="text-xs uppercase tracking-luxury text-luxe-gold font-semibold block">
                OUR STORY
              </span>
              <h3 className="font-serif text-2xl text-luxe-black font-normal">
                An Unwavering Pursuit of Distinctive Beauty
              </h3>
              <p className="text-sm sm:text-base text-luxe-black/75 font-light leading-relaxed">
                Zinat Luxe was conceived from a clear desire: to create an elevated fashion sanctuary where contemporary African women can discover pieces that resonate with grace, prestige and uncompromising tailoring. 
              </p>
              <p className="text-sm text-luxe-black/70 font-light leading-relaxed">
                Rather than chasing ephemeral fast-fashion trends, our boutique focuses on timeless silhouettes, rich textures, and architectural silhouettes that transition seamlessly from high-stakes corporate boardrooms to intimate gala celebrations. Every piece in our edit is chosen with genuine intention.
              </p>
            </div>
          </div>

          {/* Editorial Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] overflow-hidden shadow-2xl border-2 border-luxe-gold/30 relative">
              <img
                src="/images/editorial/about_craft.jpg"
                alt="Zinat Luxe Tailoring and Craft"
                className="w-full h-full object-cover object-center"
              />
            </div>
            {/* Decorative background box */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-luxe-burgundy/30 -z-10 pointer-events-none" />
          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-luxe-white border-y border-luxe-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            
            {/* Mission */}
            <div className="p-8 sm:p-10 bg-luxe-ivory border-l-4 border-luxe-burgundy shadow-sm space-y-4">
              <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block">
                OUR MISSION
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-luxe-black font-normal">
                Inspiring Confidence & Individuality
              </h3>
              <p className="font-serif text-lg text-luxe-black/90 italic leading-relaxed pt-2">
                "To inspire confidence and celebrate individuality through beautifully curated fashion that blends elegance, quality and contemporary style."
              </p>
              <p className="text-xs text-luxe-black/60 pt-2 font-light">
                We empower every client to present her most authentic, elevated self to the world.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 sm:p-10 bg-luxe-ivory border-l-4 border-luxe-gold shadow-sm space-y-4">
              <span className="text-xs uppercase tracking-luxury text-luxe-gold font-semibold block">
                OUR VISION
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-luxe-black font-normal">
                The Pinnacle of African Fashion Distinction
              </h3>
              <p className="font-serif text-lg text-luxe-black/90 italic leading-relaxed pt-2">
                "To become a recognised destination for women seeking distinctive fashion, timeless elegance and an exceptional shopping experience."
              </p>
              <p className="text-xs text-luxe-black/60 pt-2 font-light">
                Setting new benchmarks for boutique hospitality, direct ordering ease, and curated luxury.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block mb-2">
            THE CORNERSTONES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-luxe-black font-normal">
            OUR VALUES
          </h2>
          <div className="w-12 h-[1px] bg-luxe-gold mx-auto my-3" />
          <p className="text-sm text-luxe-black/70 font-light">
            The enduring principles that guide every collection we present and every client we serve.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div 
                key={v.title}
                className="p-6 bg-luxe-white border border-luxe-gold/20 hover:border-luxe-burgundy transition-all duration-300 shadow-sm flex flex-col items-center text-center space-y-3 group"
              >
                <div className="w-12 h-12 rounded-full bg-luxe-blush/30 flex items-center justify-center text-luxe-burgundy group-hover:bg-luxe-burgundy group-hover:text-luxe-ivory transition-colors">
                  <Icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <h3 className="font-serif text-lg font-medium text-luxe-black pt-1">
                  {v.title}
                </h3>
                <p className="text-xs text-luxe-black/70 font-light leading-relaxed">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* BRAND PHILOSOPHY & CLOSING STATEMENT */}
      <section className="py-20 bg-luxe-black text-luxe-ivory border-t border-luxe-gold/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-luxury text-luxe-gold font-semibold block">
            BRAND PHILOSOPHY
          </span>
          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light italic leading-snug text-luxe-ivory">
            "Fashion is never merely clothing; it is the silent language of identity, an armour of poise, and a timeless celebration of the feminine spirit."
          </blockquote>
          <div className="w-16 h-[1px] bg-luxe-gold mx-auto" />
          <p className="text-xs tracking-luxury uppercase text-luxe-gold font-semibold">
            ZINAT LUXE ATELIER • NIGERIA
          </p>
          <div className="pt-6">
            <Link
              to="/gallery"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-luxe-burgundy hover:bg-luxe-burgundyLight text-luxe-ivory text-xs font-semibold tracking-luxury uppercase transition-colors border border-luxe-gold/40"
            >
              <span>Explore The Boutique Gallery</span>
              <ArrowRight className="w-4 h-4 text-luxe-gold" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
