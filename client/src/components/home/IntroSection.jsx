import { Smartphone, Sparkles, SlidersHorizontal, ArrowRight } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import GlassButton from '../common/GlassButton';
import BrandLogoMark from '../common/BrandLogoMark';

export default function IntroSection() {
  return (
    <section className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard className="p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          {/* Subtle Blue Ambient Lighting */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#168BFF]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#00D4FF]/15 blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Introduction Text */}
            <div className="lg:col-span-7 space-y-5 animate-fade-up">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#168BFF] glass-pill">
                <Sparkles className="w-3.5 h-3.5" />
                Your Trusted Destination for Smartphones
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1730] leading-tight">
                Welcome to <span className="text-gradient-blue">MK Mobile Gallery</span>
              </h1>

              <p className="text-base sm:text-lg font-semibold text-[#168BFF]">
                Your Trusted Destination for Smartphones.
              </p>

              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  Welcome to MK Mobile Gallery, your destination for exploring smartphones from
                  leading mobile brands.
                </p>
                <p>
                  We aim to make smartphone shopping simple, convenient, and reliable. Whether you
                  are looking for a flagship smartphone or a budget-friendly device, explore
                  different options and find a phone that matches your needs.
                </p>
                <p>
                  Discover different brands, compare specifications, explore prices, and get
                  assistance in finding your next smartphone.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <GlassButton to="/products" variant="primary">
                  <Smartphone className="w-4 h-4" />
                  Browse Smartphones
                </GlassButton>
                <GlassButton to="/about" variant="secondary">
                  Learn About Us
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </div>
            </div>

            {/* Right: Smartphone-Themed Glass Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                <div className="glass-panel p-6 sm:p-7 space-y-5 animate-float-slow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <BrandLogoMark size="md" />
                      <div>
                        <p className="text-xs uppercase tracking-widest text-[#168BFF] font-semibold">
                          Store Experience
                        </p>
                        <p className="text-sm font-bold text-[#0B1730]">MK Mobile Gallery</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#168BFF]/12 text-[#168BFF] border border-[#168BFF]/25">
                      Multi-Brand
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-white/80 border border-[#0B1730]/10 shadow-sm">
                      <Smartphone className="w-5 h-5 text-[#168BFF] mb-2" />
                      <p className="text-xs font-semibold text-[#0B1730]">Flagship & Budget</p>
                      <p className="text-[11px] text-[#475569] mt-0.5">
                        Options for every need
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white/80 border border-[#0B1730]/10 shadow-sm">
                      <SlidersHorizontal className="w-5 h-5 text-[#00A8E8] mb-2" />
                      <p className="text-xs font-semibold text-[#0B1730]">Easy Comparison</p>
                      <p className="text-[11px] text-[#475569] mt-0.5">
                        RAM, storage & specs
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#168BFF]/12 to-[#00D4FF]/10 border border-[#168BFF]/25 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#0B1730]">Need help choosing?</p>
                      <p className="text-[11px] text-[#475569]">
                        Explore specs & visit our store
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#168BFF]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
