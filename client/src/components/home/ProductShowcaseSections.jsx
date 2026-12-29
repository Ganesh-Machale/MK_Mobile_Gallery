import { useEffect, useState } from 'react';
import { ArrowRight, Smartphone, Sparkles } from 'lucide-react';
import GlassButton from '../common/GlassButton';
import EmptyState from '../common/EmptyState';
import LoadingSpinner from '../common/LoadingSpinner';
import ProductCard from '../products/ProductCard';
import { fetchPublicProducts } from '../../services/productService';

export function FeaturedSmartphonesSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublicProducts({ limit: 4 }).then(({ products: data }) => {
      if (active) {
        setProducts(data.slice(0, 4));
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill mb-3">
              Smartphone Catalogue
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1730]">
              Explore Our <span className="text-gradient-blue">Smartphones</span>
            </h2>
          </div>
          <GlassButton to="/products" variant="secondary">
            View All Products
            <ArrowRight className="w-4 h-4" />
          </GlassButton>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading smartphones..." />
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Smartphone}
            title="Live Smartphone Inventory Ready"
            description="Products added to the MK Mobile Gallery database will appear here dynamically with real-time pricing, specifications, and stock availability."
            action={
              <GlassButton to="/products" variant="primary">
                Explore Catalogue Page
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            }
          />
        )}
      </div>
    </section>
  );
}

export function LatestArrivalsSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublicProducts({ sort: 'newest', limit: 4 }).then(({ products: data }) => {
      if (active) {
        setProducts(data.slice(0, 4));
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-[#168BFF] glass-pill mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Recently Added
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1730]">
              Latest <span className="text-gradient-blue">Arrivals</span>
            </h2>
          </div>
          <GlassButton to="/products?sort=newest" variant="secondary">
            See Latest Devices
            <ArrowRight className="w-4 h-4" />
          </GlassButton>
        </div>

        {loading ? (
          <LoadingSpinner label="Checking latest arrivals..." />
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} showNewArrivalBadge />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Sparkles}
            title="Latest Arrivals Will Appear Here"
            description="Newly added smartphones from the store database will be displayed here with the New Arrival label when recently stocked."
            action={
              <GlassButton to="/contact" variant="secondary">
                Ask Store About New Stock
              </GlassButton>
            }
          />
        )}
      </div>
    </section>
  );
}
