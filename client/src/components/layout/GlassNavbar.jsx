import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Smartphone, LogIn, LogOut, User } from 'lucide-react';
import BrandLogoMark from '../common/BrandLogoMark';
import GlassButton from '../common/GlassButton';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { label: 'Home', to: '/', type: 'route' },
  { label: 'About Us', to: '/about', type: 'route' },
  { label: 'Products', to: '/products', type: 'route' },
  { label: 'Brands', to: '/#brands', hash: 'brands', type: 'hash' },
  { label: 'Why Choose Us', to: '/#why-choose-us', hash: 'why-choose-us', type: 'hash' },
  { label: 'Contact', to: '/contact', type: 'route' },
];

export default function GlassNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, userLogout } = useAuth();

  const isActiveLink = (item) => {
    if (item.type === 'route') {
      if (item.to === '/') {
        return location.pathname === '/' && !location.hash;
      }
      return location.pathname.startsWith(item.to);
    }
    return location.pathname === '/' && location.hash === `#${item.hash}`;
  };

  const handleHashClick = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleUserLogout = async () => {
    await userLogout();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Left: MK Circular Logo + Brand Name */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <BrandLogoMark
              size="md"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-base sm:text-lg font-extrabold tracking-wider text-[#0B1730]">
                MK <span className="text-[#168BFF]">MOBILE</span> GALLERY
              </span>
              <span className="text-[11px] font-medium text-[#475569] tracking-wide hidden sm:block">
                Your Trusted Mobile Store
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item);
              const linkClasses = `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                active
                  ? 'text-[#168BFF] bg-[#168BFF]/10 border border-[#168BFF]/25 shadow-[0_2px_10px_rgba(22,139,255,0.12)]'
                  : 'text-[#475569] hover:text-[#0B1730] hover:bg-[#0B1730]/5 border border-transparent'
              }`;

              if (item.type === 'hash') {
                return (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={(e) => handleHashClick(e, item.hash)}
                    className={linkClasses}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link key={item.label} to={item.to} className={linkClasses}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Explore Phones CTA + Customer Sign In + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <GlassButton
              to="/products"
              variant="primary"
              className="hidden sm:inline-flex px-4 py-2 text-xs sm:text-sm"
            >
              <Smartphone className="w-4 h-4" />
              Explore Phones
            </GlassButton>

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#168BFF]/10 text-[#0B1730] border border-[#168BFF]/20">
                  <User className="w-3.5 h-3.5 text-[#168BFF]" />
                  {user.name.split(' ')[0]}
                </span>
                <GlassButton
                  variant="secondary"
                  onClick={handleUserLogout}
                  className="px-3 py-2 text-xs"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-600" />
                  Logout
                </GlassButton>
              </div>
            ) : (
              <GlassButton
                to="/login"
                variant="secondary"
                className="hidden sm:inline-flex px-3.5 py-2 text-xs sm:text-sm"
              >
                <LogIn className="w-4 h-4 text-[#168BFF]" />
                Sign In
              </GlassButton>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl bg-white/80 border border-[#0B1730]/12 text-[#0B1730] hover:border-[#168BFF]/50 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-[#0B1730]/10 animate-fade-up">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const active = isActiveLink(item);
                const mobileClasses = `px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? 'text-[#168BFF] bg-[#168BFF]/10 border border-[#168BFF]/25'
                    : 'text-[#475569] hover:text-[#0B1730] hover:bg-[#0B1730]/5'
                }`;

                if (item.type === 'hash') {
                  return (
                    <a
                      key={item.label}
                      href={item.to}
                      onClick={(e) => handleHashClick(e, item.hash)}
                      className={mobileClasses}
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={mobileClasses}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-2 flex flex-col gap-2">
                <GlassButton
                  to="/products"
                  variant="primary"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <Smartphone className="w-4 h-4" />
                  Explore Phones
                </GlassButton>

                {user ? (
                  <GlassButton
                    variant="secondary"
                    className="w-full"
                    onClick={handleUserLogout}
                  >
                    <LogOut className="w-4 h-4 text-rose-600" />
                    Logout ({user.name.split(' ')[0]})
                  </GlassButton>
                ) : (
                  <GlassButton
                    to="/login"
                    variant="secondary"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    <LogIn className="w-4 h-4 text-[#168BFF]" />
                    Sign In
                  </GlassButton>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
