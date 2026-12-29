import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import BrandLogoMark from '../common/BrandLogoMark';
import { STORE_INFO } from '../../data/storeInfo';
import { SMARTPHONE_BRANDS } from '../../data/brands';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const featuredCategories = SMARTPHONE_BRANDS.slice(0, 6);

  return (
    <footer className="relative mt-20 border-t border-[#0B1730]/10 bg-white/75 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <BrandLogoMark size="md" />
              <div>
                <h3 className="text-lg font-extrabold tracking-wide text-[#0B1730]">
                  MK <span className="text-[#168BFF]">MOBILE</span> GALLERY
                </h3>
                <p className="text-xs text-[#475569]">{STORE_INFO.tagline}</p>
              </div>
            </Link>
            <p className="text-sm text-[#475569] leading-relaxed">
              Your destination for exploring smartphones from leading mobile brands, comparing
              specifications, and finding a device that matches your needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#0B1730] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <Link to="/" className="hover:text-[#168BFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#168BFF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#168BFF] transition-colors">
                  All Smartphones
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#168BFF] transition-colors">
                  Contact & Visit Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#0B1730] mb-4">
              Smartphone Brands
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-[#475569]">
              {featuredCategories.map((brand) => (
                <li key={brand.name}>
                  <Link
                    to={`/products?brand=${encodeURIComponent(brand.slug)}`}
                    className="hover:text-[#168BFF] transition-colors"
                  >
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#0B1730] mb-4">
              Store Information
            </h4>
            <ul className="space-y-3 text-sm text-[#475569]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" />
                <span>{STORE_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  className="hover:text-[#168BFF] transition-colors break-all"
                >
                  {STORE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" />
                <span>{STORE_INFO.hours}</span>
              </li>
            </ul>

            {(STORE_INFO.socialLinks.instagram ||
              STORE_INFO.socialLinks.facebook ||
              STORE_INFO.socialLinks.youtube) && (
              <div className="flex items-center gap-3 mt-4 pt-2">
                {Object.entries(STORE_INFO.socialLinks).map(([platform, url]) =>
                  url ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/80 border border-[#0B1730]/12 text-[#475569] hover:text-[#168BFF] hover:border-[#168BFF]/50 capitalize"
                    >
                      {platform}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : null
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-[#0B1730]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569]">
          <p>© {CURRENT_YEAR} MK Mobile Gallery. All rights reserved.</p>
          <p>White Glassmorphism & Electric Blue Experience</p>
        </div>
      </div>
    </footer>
  );
}
