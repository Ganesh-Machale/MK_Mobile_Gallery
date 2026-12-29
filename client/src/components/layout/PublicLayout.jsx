import { Outlet } from 'react-router-dom';
import GlassNavbar from '../layout/GlassNavbar';
import Footer from '../layout/Footer';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Section 1: Sticky Glassmorphism Navbar */}
      <GlassNavbar />

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Section 11: Dark Glassmorphism Footer */}
      <Footer />
    </div>
  );
}
