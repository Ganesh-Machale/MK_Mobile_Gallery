import { Smartphone, PhoneCall, ArrowRight, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import GlassButton from '../common/GlassButton';
import { STORE_INFO } from '../../data/storeInfo';

export function CallToActionSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-[#168BFF]/15 blur-3xl" />
          <div className="relative max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1730]">
              Find the Smartphone That{' '}
              <span className="text-gradient-blue">Fits Your Lifestyle</span>
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Explore different brands, compare specifications, and discover your next smartphone
              at MK Mobile Gallery.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <GlassButton to="/products" variant="primary" className="px-6 py-3">
                <Smartphone className="w-4 h-4" />
                Explore Smartphones
              </GlassButton>
              <GlassButton to="/contact" variant="secondary" className="px-6 py-3">
                <PhoneCall className="w-4 h-4" />
                Contact Us
              </GlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutStoreSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard className="p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill">
                About Us
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
                A Little About <span className="text-gradient-blue">MK Mobile Gallery</span>
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                MK Mobile Gallery is a dedicated mobile phone retail store focused on helping
                customers explore smartphones across leading brands in one place. From comparing
                everyday devices to choosing flagship models, we prioritize clear information,
                customer-focused service, and a smooth shopping experience.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <GlassButton to="/about" variant="primary" className="px-6 py-3">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

export function ContactVisitSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill mb-3">
            Visit or Reach Out
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1730]">
            We Would Love to <span className="text-gradient-blue">Hear From You</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <GlassCard hover className="p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center text-[#168BFF]">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1730]">Shop Address</h3>
            <p className="text-sm text-[#475569] leading-relaxed">{STORE_INFO.address}</p>
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1730]">Contact Number</h3>
            <p className="text-sm text-[#475569] leading-relaxed">{STORE_INFO.phone}</p>
            {STORE_INFO.whatsappUrl && (
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168BFF] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat on WhatsApp
              </a>
            )}
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1730]">Email Address</h3>
            <a
              href={`mailto:${STORE_INFO.email}`}
              className="text-sm text-[#475569] hover:text-[#168BFF] transition-colors break-all block"
            >
              {STORE_INFO.email}
            </a>
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1730]">Opening Hours</h3>
            <p className="text-sm text-[#475569] leading-relaxed">{STORE_INFO.hours}</p>
            {STORE_INFO.mapsUrl && (
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168BFF] hover:underline"
              >
                View on Google Maps
              </a>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
