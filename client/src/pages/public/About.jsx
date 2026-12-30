import { Link } from 'react-router-dom';
import { Smartphone, ShieldCheck, HeartHandshake, Compass, ArrowRight } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import BrandLogoMark from '../../components/common/BrandLogoMark';
import { SMARTPHONE_BRANDS } from '../../data/brands';
import { STORE_INFO } from '../../data/storeInfo';

export default function About() {
  return (
    <div className="py-10 sm:py-14 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Card */}
        <GlassCard className="p-7 sm:p-12 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#168BFF]/15 blur-3xl" />
          <div className="relative max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <BrandLogoMark size="md" />
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill">
                About Us
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1730]">
              About <span className="text-gradient-blue">MK Mobile Gallery</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              MK Mobile Gallery is your trusted destination for exploring smartphones from leading
              mobile brands. Our goal is to make discovering, comparing, and choosing your next
              smartphone simple, transparent, and reliable.
            </p>
          </div>
        </GlassCard>

        {/* Purpose, What Customers Explore, Service Approach */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard hover className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-2xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1730]">Our Purpose</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              To help customers explore different smartphone options—from flagship models to
              everyday budget devices—with clear pricing and specifications.
            </p>
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-2xl glass-pill flex items-center justify-center text-[#168BFF]">
              <Smartphone className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1730]">What You Can Explore</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Browse smartphones by brand, compare RAM, storage, and specifications, check real-time
              availability, and view transparent store prices.
            </p>
          </GlassCard>

          <GlassCard hover className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-2xl glass-pill flex items-center justify-center text-[#168BFF]">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#0B1730]">Customer Service Approach</h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              We focus on authentic products, straightforward guidance, and a welcoming in-store
              experience tailored to what you need.
            </p>
          </GlassCard>
        </div>

        {/* Available Brands */}
        <GlassCard className="p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1730]">
                Smartphone Brands You Can Explore
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                Click any brand to view matching smartphones in our catalogue.
              </p>
            </div>
            <GlassButton to="/products" variant="primary">
              Explore Catalogue
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {SMARTPHONE_BRANDS.map((brand) => (
              <Link
                key={brand.name}
                to={`/products?brand=${encodeURIComponent(brand.slug)}`}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/80 border border-[#0B1730]/10 text-[#0B1730] hover:border-[#168BFF] hover:text-[#168BFF] transition-colors"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </GlassCard>

        {/* Contact CTA */}
        <GlassCard className="p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#168BFF]">
              <ShieldCheck className="w-4 h-4" />
              Visit MK Mobile Gallery
            </div>
            <h3 className="text-xl font-bold text-[#0B1730]">Have Questions About a Device?</h3>
            <p className="text-sm text-[#475569]">
              Reach out to us at <span className="font-medium text-[#0B1730]">{STORE_INFO.email}</span> or visit our store.
            </p>
          </div>
          <GlassButton to="/contact" variant="secondary">
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </GlassButton>
        </GlassCard>
      </div>
    </div>
  );
}
