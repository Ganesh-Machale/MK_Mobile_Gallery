import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Smartphone } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import ProductCard from '../../components/products/ProductCard';
import { fetchPublicProducts } from '../../services/productService';
import { SMARTPHONE_BRANDS } from '../../data/brands';

const RAM_OPTIONS = ['4GB', '6GB', '8GB', '12GB', '16GB'];
const STORAGE_OPTIONS = ['64GB', '128GB', '256GB', '512GB', '1TB'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'all');
  const [ram, setRam] = useState(searchParams.get('ram') || '');
  const [storage, setStorage] = useState(searchParams.get('storage') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlBrand = searchParams.get('brand');
    if (urlBrand && urlBrand !== brand) {
      setBrand(urlBrand);
    }
  }, [searchParams, brand]);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const timer = setTimeout(() => {
      fetchPublicProducts({
        search: search.trim() || undefined,
        brand: brand !== 'all' ? brand : undefined,
        ram: ram || undefined,
        storage: storage || undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        sort,
      }).then(({ products: data }) => {
        if (active) {
          setProducts(data);
          setLoading(false);
        }
      });
    }, 220);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, brand, ram, storage, minPrice, maxPrice, sort]);

  const handleReset = () => {
    setSearch('');
    setBrand('all');
    setRam('');
    setStorage('');
    setMinPrice('');
    setMaxPrice('');
    setSort('newest');
    setSearchParams({});
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill mb-2">
              Smartphone Catalogue
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1730]">
              Explore <span className="text-gradient-blue">Smartphones</span>
            </h1>
            <p className="text-sm text-[#475569] mt-1">
              Search, filter by specifications, compare prices, and check store availability.
            </p>
          </div>
          <p className="text-sm font-semibold text-[#475569]">
            {loading ? 'Searching...' : `${products.length} device(s) found`}
          </p>
        </div>

        {/* Search & Filter Bar */}
        <GlassCard className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#168BFF]">
            <SlidersHorizontal className="w-4 h-4" />
            Search & Filter
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Search */}
            <div className="relative sm:col-span-2">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by brand or model (e.g., iPhone 15, Galaxy S24)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] placeholder:text-[#64748B] focus:outline-none focus:border-[#168BFF]"
              />
            </div>

            {/* Brand */}
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            >
              <option value="all">All Brands</option>
              {SMARTPHONE_BRANDS.map((b) => (
                <option key={b.name} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            >
              <option value="newest">Sort: Latest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 items-center">
            <select
              value={ram}
              onChange={(e) => setRam(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            >
              <option value="">Any RAM</option>
              {RAM_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r} RAM
                </option>
              ))}
            </select>

            <select
              value={storage}
              onChange={(e) => setStorage(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            >
              <option value="">Any Storage</option>
              {STORAGE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min Price (₹)"
              className="px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] placeholder:text-[#64748B] focus:outline-none focus:border-[#168BFF]"
            />

            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max Price (₹)"
              className="px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#0B1730]/12 text-sm text-[#0B1730] placeholder:text-[#64748B] focus:outline-none focus:border-[#168BFF]"
            />

            <GlassButton
              variant="secondary"
              onClick={handleReset}
              className="col-span-2 sm:col-span-1 py-2.5"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </GlassButton>
          </div>
        </GlassCard>

        {/* Product Grid */}
        {loading ? (
          <LoadingSpinner label="Loading smartphones from store catalogue..." />
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} showNewArrivalBadge />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Smartphone}
            title="No Matching Smartphones Found"
            description="No active smartphones matched your current filters, or the store database has no products added yet."
            action={
              <GlassButton variant="primary" onClick={handleReset}>
                Clear Filters
              </GlassButton>
            }
          />
        )}
      </div>
    </div>
  );
}
