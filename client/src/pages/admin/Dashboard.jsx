import { useEffect, useState } from 'react';
import {
  Smartphone,
  Boxes,
  ShoppingBag,
  IndianRupee,
  AlertTriangle,
  PackageX,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import StatCard from '../../components/dashboard/StatCard';
import GlassCard from '../../components/common/GlassCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { fetchDashboardStats, fetchSalesOverview } from '../../services/inventoryService';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([fetchDashboardStats(), fetchSalesOverview()])
      .then(([statsData, overviewData]) => {
        if (active) {
          setStats(statsData);
          setOverview(overviewData);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Failed to load dashboard statistics.');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <LoadingSpinner label="Loading store analytics..." />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
          Store <span className="text-gradient-blue">Dashboard</span>
        </h1>
        <p className="text-sm text-[#475569] mt-1">
          Live overview of products, stock levels, sales revenue, and top brands.
        </p>
      </div>

      <ErrorMessage message={error} />

      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <StatCard
            title="Total Products"
            value={stats.totalProducts}
            subtitle="Active catalogue models"
            icon={Smartphone}
            tone="blue"
          />
          <StatCard
            title="Available Stock"
            value={stats.totalAvailableStock}
            subtitle="Total units in store"
            icon={Boxes}
            tone="blue"
          />
          <StatCard
            title="Total Units Sold"
            value={stats.totalUnitsSold}
            subtitle="Completed sales"
            icon={ShoppingBag}
            tone="emerald"
          />
          <StatCard
            title="Total Sales Revenue"
            value={`₹${Number(stats.totalSalesRevenue || 0).toLocaleString('en-IN')}`}
            subtitle={`Estimated profit: ₹${Number(stats.totalProfit || 0).toLocaleString('en-IN')}`}
            icon={IndianRupee}
            tone="emerald"
          />
          <StatCard
            title="Low Stock Products"
            value={stats.lowStockProducts}
            subtitle="At or below threshold"
            icon={AlertTriangle}
            tone="amber"
          />
          <StatCard
            title="Out of Stock"
            value={stats.outOfStockProducts}
            subtitle="Needs restocking"
            icon={PackageX}
            tone="rose"
          />
        </div>
      )}

      {overview && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Revenue */}
          <GlassCard className="p-6 space-y-4">
            <h2 className="text-base font-bold text-[#0B1730]">Monthly Revenue</h2>
            {overview.monthlyRevenue.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={overview.monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(11,23,48,0.08)" />
                    <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#168BFF"
                      fill="rgba(22, 139, 255, 0.2)"
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-sm text-[#64748B] py-12 text-center">
                No sales recorded yet. Monthly revenue chart will appear once sales are made.
              </p>
            )}
          </GlassCard>

          {/* Top-Selling Brands */}
          <GlassCard className="p-6 space-y-4">
            <h2 className="text-base font-bold text-[#0B1730]">Top-Selling Brands</h2>
            {overview.topSellingBrands.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={overview.topSellingBrands}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(11,23,48,0.08)" />
                    <XAxis dataKey="brand" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                    <Tooltip />
                    <Bar dataKey="unitsSold" fill="#168BFF" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-sm text-[#64748B] py-12 text-center">
                Brand sales breakdown will appear after recording your first sale.
              </p>
            )}
          </GlassCard>

          {/* Inventory Overview by Brand */}
          <GlassCard className="p-6 space-y-4 lg:col-span-2">
            <h2 className="text-base font-bold text-[#0B1730]">Inventory Overview by Brand</h2>
            {overview.inventoryOverview.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={overview.inventoryOverview}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(11,23,48,0.08)" />
                    <XAxis dataKey="brand" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                    <Tooltip />
                    <Bar dataKey="totalStock" fill="#00A8E8" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-sm text-[#64748B] py-12 text-center">
                Add products to see stock distribution across brands.
              </p>
            )}
          </GlassCard>
        </div>
      )}
    </div>
  );
}
