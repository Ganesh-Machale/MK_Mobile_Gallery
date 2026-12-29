import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { SMARTPHONE_BRANDS } from '../../data/brands';

export default function BrandsSection() {
  return (
    <section id="brands" className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill mb-3">
              Browse by Brand
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1730]">
              Explore Your <span className="text-gradient-blue">Favourite Brands</span>
            </h2>
            <p className="text-sm text-[#475569] mt-2 max-w-xl">
              Select a smartphone brand to filter and explore available models in our catalogue.
            </p>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-[#168BFF] hover:text-[#0B1730] transition-colors inline-flex items-center gap-1"
          >
            View All Brands
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {SMARTPHONE_BRANDS.map((brand) => (
            <Link
              key={brand.name}
              to={`/products?brand=${encodeURIComponent(brand.slug)}`}
              className="group block focus:outline-none"
            >
              <GlassCard
                hover
                className="p-5 flex flex-col items-center justify-center text-center gap-3 h-full"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${brand.accent} border border-[#0B1730]/12 flex items-center justify-center text-sm font-extrabold tracking-tight text-[#0B1730] group-hover:border-[#168BFF]/50 group-hover:scale-105 transition-all duration-200`}
                >
                  {brand.badge}
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold text-[#0B1730] group-hover:text-[#168BFF] transition-colors">
                    {brand.name}
                  </span>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
