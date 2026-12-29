import { Link } from 'react-router-dom';
import { Eye, Smartphone, Sparkles } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { isNewArrival } from '../../services/productService';

export default function ProductCard({ product, showNewArrivalBadge = false }) {
  const {
    _id,
    brand,
    model,
    RAM,
    storage,
    MRP,
    sellingPrice,
    stock = 0,
    images = [],
    primaryImageIndex = 0,
    createdAt,
  } = product;

  const primaryImage =
    images[primaryImageIndex]?.url || images[0]?.url || null;

  const discountPercent =
    MRP && sellingPrice && MRP > sellingPrice
      ? Math.round(((MRP - sellingPrice) / MRP) * 100)
      : 0;

  const inStock = stock > 0;
  const showNewBadge = showNewArrivalBadge && isNewArrival(createdAt);

  return (
    <GlassCard hover className="overflow-hidden flex flex-col h-full p-4">
      {/* Image Area */}
      <div className="relative aspect-[4/3] rounded-2xl bg-[#F3F8FF] border border-[#168BFF]/15 overflow-hidden mb-4 flex items-center justify-center">
        {primaryImage ? (
          <img
            src={primaryImage}
            alt={`${brand} ${model}`}
            className="w-full h-full object-contain p-3 transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-[#475569]/60 gap-2">
            <Smartphone className="w-10 h-10" />
            <span className="text-xs">No image</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {showNewBadge && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#168BFF] text-white shadow">
              <Sparkles className="w-3 h-3" />
              New Arrival
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-700 border border-emerald-500/30">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        <span
          className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
            inStock
              ? 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30'
              : 'bg-rose-500/15 text-rose-700 border-rose-500/30'
          }`}
        >
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#168BFF]">
          {brand}
        </span>
        <h3 className="text-base font-bold text-[#0B1730] mt-0.5 line-clamp-1">
          {model}
        </h3>

        <div className="flex items-center gap-2 mt-2 text-xs text-[#475569]">
          {RAM && (
            <span className="px-2.5 py-1 rounded-lg bg-[#0B1730]/5 border border-[#0B1730]/10">
              {RAM} RAM
            </span>
          )}
          {storage && (
            <span className="px-2.5 py-1 rounded-lg bg-[#0B1730]/5 border border-[#0B1730]/10">
              {storage}
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="mt-4 pt-3 border-t border-[#0B1730]/10 flex items-baseline justify-between gap-2">
          <div>
            <div className="text-lg font-extrabold text-[#0B1730]">
              ₹{Number(sellingPrice || 0).toLocaleString('en-IN')}
            </div>
            {MRP > sellingPrice && (
              <div className="text-xs text-[#64748B] line-through">
                MRP ₹{Number(MRP).toLocaleString('en-IN')}
              </div>
            )}
          </div>

          <Link
            to={`/products/${_id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold btn-electric"
          >
            <Eye className="w-3.5 h-3.5" />
            View Details
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}
