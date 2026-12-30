import { Outlet } from 'react-router-dom';
import GlassSidebar from './GlassSidebar';

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <GlassSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
