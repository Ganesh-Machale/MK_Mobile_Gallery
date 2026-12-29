import mkBanner from '../../assets/mk-banner.jpg';
import BrandLogoMark from '../common/BrandLogoMark';
import GlassButton from '../common/GlassButton';
import { Smartphone, ArrowRight } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative pt-4 pb-8 sm:pt-6 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle White Glass Container around the official MK Mobile Gallery banner */}
        <div className="glass-panel p-2 sm:p-3 overflow-hidden relative group">
          <div className="relative rounded-2xl overflow-hidden bg-[#050B18]">
            <img
              src={mkBanner}
              alt="MK Mobile Gallery — Your Trusted Mobile Store: Explore, Compare, Buy"
              className="w-full h-auto block object-contain rounded-2xl"
            />
          </div>

          {/* Mobile-friendly quick action bar beneath banner on small screens */}
          <div className="mt-3 px-2 pb-1 flex flex-col sm:hidden items-center justify-between gap-2.5 text-center">
            <div className="flex items-center gap-2 text-xs text-[#475569] font-medium">
              <BrandLogoMark size="sm" />
              <span>Explore • Compare • Buy Smartphones</span>
            </div>
            <div className="flex items-center gap-2 w-full">
              <GlassButton to="/products" variant="primary" className="flex-1 py-2 text-xs">
                <Smartphone className="w-3.5 h-3.5" />
                Explore Phones
              </GlassButton>
              <GlassButton to="/contact" variant="secondary" className="flex-1 py-2 text-xs">
                Contact Store
                <ArrowRight className="w-3.5 h-3.5" />
              </GlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
