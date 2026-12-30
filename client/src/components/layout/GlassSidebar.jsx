import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Smartphone,
  PlusCircle,
  ReceiptIndianRupee,
  Users,
  Boxes,
  History,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import BrandLogoMark from '../common/BrandLogoMark';
import { useAuth } from '../../context/AuthContext';

const ADMIN_LINKS = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', to: '/admin/products', icon: Smartphone },
  { label: 'Add Product', to: '/admin/products/new', icon: PlusCircle },
  { label: 'Sales', to: '/admin/sales', icon: ReceiptIndianRupee },
  { label: 'Customers', to: '/admin/customers', icon: Users },
  { label: 'Inventory', to: '/admin/inventory', icon: Boxes },
  { label: 'Stock History', to: '/admin/stock-history', icon: History },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export default function GlassSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const navContent = (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[#0B1730]/10">
        <BrandLogoMark size="md" />
        <div className="min-w-0">
          <p className="text-sm font-extrabold text-[#0B1730] truncate">MK ADMIN</p>
          <p className="text-[11px] text-[#475569] truncate">{admin?.email}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto">
        {ADMIN_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#168BFF] text-white shadow-[0_4px_14px_rgba(22,139,255,0.3)]'
                    : 'text-[#475569] hover:text-[#0B1730] hover:bg-[#0B1730]/5'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t border-[#0B1730]/10 space-y-2">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#168BFF] hover:bg-[#168BFF]/10 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          View Public Website
        </a>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden sticky top-0 z-40 glass-nav px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BrandLogoMark size="sm" />
          <span className="text-sm font-extrabold text-[#0B1730]">MK ADMIN PANEL</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="p-2 rounded-xl bg-white/80 border border-[#0B1730]/12 text-[#0B1730]"
          aria-label="Toggle admin menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#0B1730]/35 backdrop-blur-sm">
          <div className="w-72 h-full glass-panel rounded-none">{navContent}</div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen glass-panel rounded-none border-y-0 border-l-0">
        {navContent}
      </aside>
    </>
  );
}
