import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, CheckCircle, ArrowRight, Sparkles, Compass, ShieldCheck, Truck, HelpCircle } from 'lucide-react';
import { generateGeneralWhatsAppUrl } from '../utils/whatsapp';

export const Services: React.FC = () => {
  const serviceCategories = [
    {
      title: "Women's Fashion",
      tagline: "Couture Silhouettes & Ready-to-Wear",
      description: "Our clothing collection brings together breathtaking evening gowns, sophisticated blouses, statement two-piece sets, relaxed daytime elegance and commanding corporate power wear. Each garment is selected for superior drape, breathable luxury textiles and timeless tailoring.",
      features: [
        "Floor-length gala and bridal guest gowns",
        "Tailored wrap and asymmetric two-piece sets",
        "Executive silk blouses and corporate power suits",
        "Occasion cocktail wear and evening separates"
      ],
      image: "/images/services/service_fashion.jpg",
      link: "/gallery?category=CLOTHING"
    },
    {
      title: "Handbags & Purses",
      tagline: "Artisanal Leathercraft & Evening Clutches",
      description: "A handbag is the definitive punctuation mark of an outfit. We curate structured calfskin satchels, diamond-quilted lambskin shoulder bags, and gilded metallic evening minaudières crafted to accompany you effortlessly from business engagements to black-tie celebrations.",
      features: [
        "Structured top-handle leather satchels",
        "Diamond-quilted lambskin flap bags with 24k gold hardware",
        "Hardcase metallic evening clutches and minaudières",
        "Versatile day-to-evening crossbody styles"
      ],
      image: "/images/services/service_bags.jpg",
      link: "/gallery?category=HANDBAGS"
    },
    {
      title: "Shoes & Footwear",
      tagline: "Pointed Stilettos, Kitten Heels & Mules",
      description: "Engineered for both dramatic elegance and wearable poise. Our footwear edit features Italian patent pumps, crystal-encrusted strappy stilettos, sleek slingback kitten heels, and supple suede mules designed to elevate every stride.",
      features: [
        "100mm high-gloss patent leather pointed pumps",
        "Faceted crystal strappy evening stilettos",
        "Architectural kitten-heel slingbacks for boardroom ease",
        "Cushioned insoles crafted for extended wear"
      ],
      image: "/images/services/service_shoes_gem.jpg",
      link: "/gallery?category=SHOES"
    },
    {
      title: "Fashion Accessories",
      tagline: "Jewellery, Silk Scarves & Statement Accents",
      description: "The finishing touches that define your aesthetic signature. Discover heavyweight hand-rolled silk twill scarves, organic molten-gold statement earrings, natural baroque pearl chokers, and beveled UV400 cat-eye sunglasses.",
      features: [
        "100% heavy silk twill square foulards (90cm)",
        "24k gold-plated hammered sculptural earrings",
        "Cultured freshwater baroque pearl chokers",
        "Handcrafted luxury acetate sunglasses"
      ],
      image: "/images/services/service_necklace_gem.jpg",
      link: "/gallery?category=ACCESSORIES"
    }
  ];

  return (
    <div className="bg-luxe-ivory min-h-screen">
      
      {/* Hero */}
      <section className="py-20 lg:py-24 bg-luxe-black text-luxe-ivory border-b border-luxe-gold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-luxury text-luxe-gold font-semibold block mb-3">
            BESPOKE BOUTIQUE HOSPITALITY
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal max-w-3xl mx-auto leading-tight">
            AN ELEVATED FASHION EXPERIENCE
          </h1>
          <div className="w-16 h-[1.5px] bg-luxe-gold mx-auto my-4" />
          <p className="text-base sm:text-lg text-luxe-ivory/80 font-light max-w-2xl mx-auto leading-relaxed">
            Thoughtfully curated style, effortless shopping and personalised attention.
          </p>
        </div>
      </section>

      {/* Main 4 Fashion Offerings Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {serviceCategories.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <div 
              key={service.title}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                isEven ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Col */}
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative aspect-[4/5] overflow-hidden shadow-xl border border-luxe-gold/30 group">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxe-black/40 via-transparent to-transparent" />
                </div>
              </div>

              {/* Text Col */}
              <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block">
                  {service.tagline}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-luxe-black font-normal">
                  {service.title}
                </h2>
                <div className="w-12 h-[1px] bg-luxe-gold" />
                <p className="text-sm sm:text-base text-luxe-black/75 font-light leading-relaxed">
                  {service.description}
                </p>

                {/* Features list */}
                <div className="space-y-2.5 pt-2">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-luxe-black/80 font-light">
                      <CheckCircle className="w-4 h-4 text-luxe-gold mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center space-x-4">
                  <Link
                    to={service.link}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-luxe-burgundy hover:bg-luxe-burgundyLight text-luxe-ivory text-xs font-semibold tracking-luxury uppercase transition-colors shadow-sm"
                  >
                    <span>Browse {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-luxe-gold" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* PERSONAL STYLE INSPIRATION & CUSTOMER ASSISTANCE */}
      <section className="py-20 bg-luxe-white border-y border-luxe-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            
            {/* Style Inspiration */}
            <div className="p-8 sm:p-10 bg-luxe-ivory border border-luxe-gold/30 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-full bg-luxe-blush/30 flex items-center justify-center text-luxe-burgundy mb-2">
                <Compass className="w-6 h-6 stroke-[1.75]" />
              </div>
              <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block">
                CONCIERGE STYLING
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-luxe-black font-normal">
                Personal Style Inspiration
              </h3>
              <p className="text-sm text-luxe-black/75 font-light leading-relaxed">
                Need guidance pairing a couture gown with the perfect heels, or matching our Vendôme Quilted Bag with tailored corporate trousers? Our boutique stylist provides tailored recommendations to complement your body silhouette and event brief.
              </p>
              <div className="pt-2">
                <a
                  href={generateGeneralWhatsAppUrl("Hello Zinat Luxe! I would love personal styling inspiration and recommendations for an upcoming event.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs font-semibold tracking-luxury uppercase text-luxe-burgundy hover:text-luxe-burgundyLight"
                >
                  <MessageCircle className="w-4 h-4 text-luxe-gold" />
                  <span>Request Styling Advice</span>
                </a>
              </div>
            </div>

            {/* Customer Assistance */}
            <div className="p-8 sm:p-10 bg-luxe-ivory border border-luxe-gold/30 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-full bg-luxe-blush/30 flex items-center justify-center text-luxe-burgundy mb-2">
                <HelpCircle className="w-6 h-6 stroke-[1.75]" />
              </div>
              <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block">
                INSTANT WHATSAPP SUPPORT
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-luxe-black font-normal">
                Direct Customer Assistance
              </h3>
              <p className="text-sm text-luxe-black/75 font-light leading-relaxed">
                We make it effortless to ask questions about specific measurements, exact garment drape, fabric textures, real-time availability, and bespoke sizing adjustments directly with our Nigerian boutique desk over WhatsApp.
              </p>
              <div className="pt-2">
                <a
                  href={generateGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs font-semibold tracking-luxury uppercase text-luxe-burgundy hover:text-luxe-burgundyLight"
                >
                  <MessageCircle className="w-4 h-4 text-luxe-gold" />
                  <span>Chat With Concierge (09129129572)</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ORDER AND DELIVERY INFORMATION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block mb-2">
            TRANSPARENT PROCESS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-luxe-black font-normal">
            ORDER & DELIVERY INFORMATION
          </h2>
          <div className="w-12 h-[1px] bg-luxe-gold mx-auto my-3" />
          <p className="text-sm text-luxe-black/70 font-light">
            How our seamless WhatsApp ordering and bespoke dispatch system works.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 bg-luxe-white border border-luxe-gold/20 space-y-4 shadow-sm">
            <span className="font-serif text-3xl text-luxe-gold font-bold block">01</span>
            <h3 className="font-serif text-xl font-medium text-luxe-black">
              Select Size & Colour
            </h3>
            <p className="text-xs sm:text-sm text-luxe-black/70 font-light leading-relaxed">
              Explore our boutique gallery. When viewing any piece, choose your exact size, preferred colourway, and quantity before clicking the WhatsApp Order button.
            </p>
          </div>

          <div className="p-8 bg-luxe-white border border-luxe-gold/20 space-y-4 shadow-sm">
            <span className="font-serif text-3xl text-luxe-gold font-bold block">02</span>
            <h3 className="font-serif text-xl font-medium text-luxe-black">
              Direct WhatsApp Confirmation
            </h3>
            <p className="text-xs sm:text-sm text-luxe-black/70 font-light leading-relaxed">
              Your selections automatically populate a formatted WhatsApp message to 09129129572. Our concierge immediately confirms inventory, shares real-time photos if requested, and provides payment invoice details.
            </p>
          </div>

          <div className="p-8 bg-luxe-white border border-luxe-gold/20 space-y-4 shadow-sm">
            <span className="font-serif text-3xl text-luxe-gold font-bold block">03</span>
            <h3 className="font-serif text-xl font-medium text-luxe-black">
              Tailored Delivery Dispatch
            </h3>
            <p className="text-xs sm:text-sm text-luxe-black/70 font-light leading-relaxed">
              Every order is hand-packaged in signature Zinat Luxe presentation boxes with tissue and ribbons. We coordinate reliable courier dispatch across Lagos, Abuja, Port Harcourt and all Nigerian states, plus international DHL express.
            </p>
          </div>

        </div>

        <div className="mt-12 p-6 bg-luxe-blushLight border border-luxe-gold/30 text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold">
            Configurable Delivery Note
          </p>
          <p className="text-xs text-luxe-black/80 font-light leading-relaxed">
            Exact delivery transit schedules, dispatch fees, and tracking numbers are confirmed individually on WhatsApp depending on your delivery address in Nigeria or abroad.
          </p>
        </div>
      </section>

    </div>
  );
};
