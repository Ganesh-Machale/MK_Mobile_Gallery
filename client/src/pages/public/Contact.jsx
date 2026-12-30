import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import { STORE_INFO } from '../../data/storeInfo';

export default function Contact() {
  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill">
            Contact & Store Location
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1730]">
            Visit or Contact <span className="text-gradient-blue">MK Mobile Gallery</span>
          </h1>
          <p className="text-sm sm:text-base text-[#475569]">
            Reach out to our store for smartphone availability, pricing enquiries, or in-person
            assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <GlassCard hover className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-2xl glass-pill flex items-center justify-center text-[#168BFF]">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1730]">Store Address</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{STORE_INFO.address}</p>
            {STORE_INFO.mapsUrl && (
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-2xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Phone className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1730]">Phone & WhatsApp</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{STORE_INFO.phone}</p>
            {STORE_INFO.whatsappUrl && (
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#168BFF] hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                Message on WhatsApp
              </a>
            )}
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-2xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1730]">Email Address</h2>
            <a
              href={`mailto:${STORE_INFO.email}`}
              className="text-sm font-medium text-[#168BFF] hover:underline break-all"
            >
              {STORE_INFO.email}
            </a>
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-2xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1730]">Opening Hours</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{STORE_INFO.hours}</p>
          </GlassCard>
        </div>

        <GlassCard className="p-7 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#0B1730]">Looking for a Specific Smartphone?</h2>
          <p className="text-sm text-[#475569] max-w-lg mx-auto">
            Browse our online catalogue to check models, specifications, and current stock before
            visiting.
          </p>
          <GlassButton to="/products" variant="primary">
            Browse All Smartphones
          </GlassButton>
        </GlassCard>
      </div>
    </div>
  );
}
