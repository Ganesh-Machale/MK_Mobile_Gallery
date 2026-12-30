import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Smartphone, CheckCircle2, XCircle, PhoneCall } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { fetchProductById } from '../../services/productService';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchProductById(id)
      .then((data) => {
        if (active) {
          setProduct(data);
          setSelectedImgIdx(data.primaryImageIndex || 0);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError('Unable to load smartphone details.');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="py-20">
        <LoadingSpinner label="Loading smartphone details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          icon={Smartphone}
          title="Smartphone Not Found"
          description={error || 'This smartphone may have been archived or removed.'}
          action={
            <GlassButton to="/products" variant="primary">
              <ArrowLeft className="w-4 h-4" />
              Back to Catalogue
            </GlassButton>
          }
        />
      </div>
    );
  }

  const images = product.images || [];
  const mainImage = images[selectedImgIdx]?.url || images[0]?.url || null;
  const discountPercent =
    product.MRP && product.sellingPrice && product.MRP > product.sellingPrice
      ? Math.round(((product.MRP - product.sellingPrice) / product.MRP) * 100)
      : 0;
  const inStock = product.stock > 0;
  const specsEntries = Object.entries(product.specifications || {});

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] hover:text-[#0B1730] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Smartphones
        </Link>

        <GlassCard className="p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Gallery */}
            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-square rounded-2xl bg-[#F3F8FF] border border-[#168BFF]/15 flex items-center justify-center overflow-hidden p-6">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={`${product.brand} ${product.model}`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Smartphone className="w-20 h-20 text-[#475569]/40" />
                )}
              </div>

              {images.length > 1 && (
                <div className="flex flex-wrap gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={img.publicId || idx}
                      type="button"
                      onClick={() => setSelectedImgIdx(idx)}
                      className={`w-16 h-16 rounded-xl bg-[#F3F8FF] p-1.5 border-2 transition-all cursor-pointer ${
                        idx === selectedImgIdx
                          ? 'border-[#168BFF] shadow-sm'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#168BFF]">
                  {product.brand}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1730] mt-1">
                  {product.model}
                </h1>
              </div>

              {/* Availability */}
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                    inStock
                      ? 'bg-emerald-500/12 text-emerald-700 border-emerald-500/30'
                      : 'bg-rose-500/12 text-rose-700 border-rose-500/30'
                  }`}
                >
                  {inStock ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Available in Store ({product.stock} in stock)
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      Currently Out of Stock
                    </>
                  )}
                </span>

                {discountPercent > 0 && (
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#168BFF]/12 text-[#168BFF] border border-[#168BFF]/25">
                    Save {discountPercent}%
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="p-5 rounded-2xl bg-[#F3F8FF] border border-[#168BFF]/15 flex flex-wrap items-baseline gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-[#475569]">Store Price</p>
                  <p className="text-3xl font-extrabold text-[#0B1730]">
                    ₹{Number(product.sellingPrice || 0).toLocaleString('en-IN')}
                  </p>
                </div>
                {product.MRP > product.sellingPrice && (
                  <div>
                    <p className="text-xs text-[#64748B]">MRP</p>
                    <p className="text-lg font-semibold text-[#64748B] line-through">
                      ₹{Number(product.MRP).toLocaleString('en-IN')}
                    </p>
                  </div>
                )}
              </div>

              {/* Key Variants */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-white/80 border border-[#0B1730]/10">
                  <p className="text-[11px] uppercase text-[#64748B] font-semibold">RAM</p>
                  <p className="text-sm font-bold text-[#0B1730] mt-0.5">{product.RAM}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/80 border border-[#0B1730]/10">
                  <p className="text-[11px] uppercase text-[#64748B] font-semibold">Storage</p>
                  <p className="text-sm font-bold text-[#0B1730] mt-0.5">{product.storage}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/80 border border-[#0B1730]/10">
                  <p className="text-[11px] uppercase text-[#64748B] font-semibold">Color</p>
                  <p className="text-sm font-bold text-[#0B1730] mt-0.5">{product.color}</p>
                </div>
              </div>

              {product.description && (
                <div className="space-y-2">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B1730]">
                    Overview
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed">{product.description}</p>
                </div>
              )}

              {specsEntries.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B1730]">
                    Specifications
                  </h2>
                  <div className="rounded-2xl border border-[#0B1730]/10 overflow-hidden divide-y divide-[#0B1730]/10 bg-white/75">
                    {specsEntries.map(([key, value]) => (
                      <div key={key} className="grid grid-cols-3 px-4 py-2.5 text-sm">
                        <span className="font-semibold text-[#475569]">{key}</span>
                        <span className="col-span-2 text-[#0B1730] font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-3">
                <GlassButton to="/contact" variant="primary" className="px-6 py-3">
                  <PhoneCall className="w-4 h-4" />
                  Enquire at Store
                </GlassButton>
                <GlassButton to="/products" variant="secondary" className="px-6 py-3">
                  Compare More Phones
                </GlassButton>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
