import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, MapPin, Instagram, Facebook, Music2, Share2, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { generateGeneralWhatsAppUrl } from '../utils/whatsapp';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (formStatus === 'error') setFormStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setFormStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      setFormStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.subject.trim()) {
      setFormStatus('error');
      setErrorMessage('Please enter an inquiry subject.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setFormStatus('error');
      setErrorMessage('Please enter a message with at least 10 characters.');
      return;
    }

    setFormStatus('loading');

    // Simulate backend submission endpoint (e.g., Formspree / SendGrid / Custom Node API)
    setTimeout(() => {
      setFormStatus('success');
      setFormData({
        fullName: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 900);
  };

  return (
    <div className="bg-luxe-ivory min-h-screen">
      
      {/* Editorial Hero */}
      <section className="py-20 lg:py-24 bg-luxe-black text-luxe-ivory border-b border-luxe-gold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-luxury text-luxe-gold font-semibold block">
            CLIENT CONCIERGE & INQUIRIES
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal max-w-3xl mx-auto leading-tight">
            WE WOULD LOVE TO HEAR FROM YOU
          </h1>
          <div className="w-16 h-[1.5px] bg-luxe-gold mx-auto my-4" />
          <p className="text-base sm:text-lg text-luxe-ivory/80 font-light max-w-xl mx-auto leading-relaxed">
            Questions about a style, an order or a collection? We're here to help.
          </p>
        </div>
      </section>

      {/* Main Content: Info & Contact Form */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Contact & WhatsApp Concierge (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Direct WhatsApp Callout Card */}
            <div className="p-8 bg-luxe-burgundy text-luxe-ivory border border-luxe-gold/40 shadow-xl space-y-4">
              <span className="text-[10px] uppercase tracking-luxury text-luxe-gold font-semibold block">
                FASTEST ASSISTANCE
              </span>
              <h3 className="font-serif text-2xl font-normal">
                Direct WhatsApp Concierge
              </h3>
              <p className="text-xs sm:text-sm text-luxe-ivory/80 font-light leading-relaxed">
                Connect directly with our styling desk for instant product inquiries, measurement sizing support, and personalized order coordination.
              </p>
              <div className="pt-2">
                <a
                  href={generateGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-luxe-gold hover:bg-luxe-goldLight text-luxe-black text-xs font-semibold tracking-luxury uppercase transition-colors flex items-center justify-center space-x-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp (09129129572)</span>
                </a>
              </div>
            </div>

            {/* Official Contact Info */}
            <div className="p-8 bg-luxe-white border border-luxe-gold/20 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-normal text-luxe-black pb-2 border-b border-luxe-black/10">
                Official Channels
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-luxe-black/80 font-light">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-luxe-burgundy flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-luxe-black block">Business Location</span>
                    <span>Nigeria</span>
                    <span className="text-[11px] text-luxe-black/50 block">Nationwide & International Courier Shipping</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-luxe-burgundy flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-luxe-black block">Phone / WhatsApp Line</span>
                    <a href="tel:09129129572" className="hover:text-luxe-burgundy transition-colors">
                      09129129572
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-5 h-5 text-luxe-burgundy flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-luxe-black block">Client Email</span>
                    <a href="mailto:dollyziba@gmail.com" className="hover:text-luxe-burgundy transition-colors">
                      dollyziba@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Clock className="w-5 h-5 text-luxe-burgundy flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-luxe-black block">Boutique Inquiries Hours</span>
                    <span>Monday — Saturday: 9:00 AM – 7:00 PM (WAT)</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-luxe-black/10">
                <span className="text-xs uppercase tracking-luxury text-luxe-gold font-semibold block mb-3">
                  Connect On Social
                </span>
                <div className="flex items-center space-x-3">
                  {[
                    { icon: Instagram, label: 'Instagram', url: 'https://instagram.com' },
                    { icon: Facebook, label: 'Facebook', url: 'https://facebook.com' },
                    { icon: Music2, label: 'TikTok', url: 'https://tiktok.com' },
                    { icon: Share2, label: 'Pinterest', url: 'https://pinterest.com' },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full bg-luxe-ivory border border-luxe-gold/30 flex items-center justify-center text-luxe-black hover:bg-luxe-burgundy hover:text-luxe-ivory transition-colors"
                        aria-label={s.label}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Formal Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-luxe-white p-8 sm:p-10 border border-luxe-gold/30 shadow-md">
            <div className="mb-6 space-y-2">
              <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block">
                SEND AN INQUIRY
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-luxe-black font-normal">
                Direct Client Message
              </h2>
              <p className="text-xs text-luxe-black/60 font-light">
                Fill in the details below and our concierge team will respond within 24 business hours.
              </p>
            </div>

            {formStatus === 'success' ? (
              <div className="py-12 text-center space-y-4 animate-fade-in bg-emerald-50/50 p-6 border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-2xl text-luxe-black font-normal">
                  Message Sent With Distinction
                </h3>
                <p className="text-xs sm:text-sm text-luxe-black/75 max-w-md mx-auto font-light leading-relaxed">
                  Thank you for contacting Zinat Luxe. Our concierge has received your message and will reply to <span className="font-semibold text-luxe-black">{formData.email || 'your email'}</span> promptly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="px-6 py-2.5 bg-luxe-burgundy text-luxe-ivory text-xs font-semibold tracking-luxury uppercase hover:bg-luxe-burgundyLight transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs uppercase tracking-luxury font-semibold text-luxe-black mb-1.5">
                    Full Name <span className="text-luxe-burgundy">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Adebisi Zinat"
                    className="w-full px-4 py-3 bg-luxe-ivory/50 border border-luxe-black/15 text-xs sm:text-sm text-luxe-black focus:outline-none focus:border-luxe-burgundy focus:bg-luxe-white transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs uppercase tracking-luxury font-semibold text-luxe-black mb-1.5">
                    Email Address <span className="text-luxe-burgundy">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. client@example.com"
                    className="w-full px-4 py-3 bg-luxe-ivory/50 border border-luxe-black/15 text-xs sm:text-sm text-luxe-black focus:outline-none focus:border-luxe-burgundy focus:bg-luxe-white transition-colors"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs uppercase tracking-luxury font-semibold text-luxe-black mb-1.5">
                    Subject <span className="text-luxe-burgundy">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Couture Gown Sizing Inquiry / Special Occasion Order"
                    className="w-full px-4 py-3 bg-luxe-ivory/50 border border-luxe-black/15 text-xs sm:text-sm text-luxe-black focus:outline-none focus:border-luxe-burgundy focus:bg-luxe-white transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs uppercase tracking-luxury font-semibold text-luxe-black mb-1.5">
                    Your Message <span className="text-luxe-burgundy">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Kindly describe your inquiry, desired delivery timeline or bespoke styling request..."
                    className="w-full px-4 py-3 bg-luxe-ivory/50 border border-luxe-black/15 text-xs sm:text-sm text-luxe-black focus:outline-none focus:border-luxe-burgundy focus:bg-luxe-white transition-colors resize-y"
                  />
                </div>

                {/* Error Banner */}
                {formStatus === 'error' && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2 rounded">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formStatus === 'loading'}
                  className="w-full py-3.5 bg-luxe-burgundy hover:bg-luxe-burgundyLight text-luxe-ivory text-xs font-semibold tracking-luxury uppercase transition-all duration-200 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg disabled:opacity-70"
                >
                  <Send className="w-4 h-4 text-luxe-gold" />
                  <span>{formStatus === 'loading' ? 'Transmitting Inquiry...' : 'Submit Inquiry'}</span>
                </button>

                <p className="text-[10px] text-center text-luxe-black/50 pt-1">
                  Connected to Zinat Luxe Concierge dispatch. For urgent same-day orders, we recommend our WhatsApp line.
                </p>
              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};
