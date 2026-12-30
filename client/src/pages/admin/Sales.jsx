import { useCallback, useEffect, useState } from 'react';
import { Search, ReceiptIndianRupee } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { fetchSales } from '../../services/salesService';
import { SMARTPHONE_BRANDS } from '../../data/brands';

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);

  const loadSales = useCallback(() => {
    setLoading(true);
    fetchSales({
      search: search.trim() || undefined,
      brand: brand !== 'all' ? brand : undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    })
      .then((list) => {
        setSales(list);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search, brand, startDate, endDate]);

  useEffect(() => {
    const timer = setTimeout(loadSales, 200);
    return () => clearTimeout(timer);
  }, [loadSales]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
          Sales <span className="text-gradient-blue">History</span>
        </h1>
        <p className="text-sm text-[#475569]">
          Track all recorded smartphone sales, payment methods, and customer purchases.
        </p>
      </div>

      <GlassCard className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer or phone..."
            className="w-full pl-10 pr-3 py-2 rounded-xl bg-white border border-[#0B1730]/12 text-sm text-[#0B1730]"
          />
        </div>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white border border-[#0B1730]/12 text-sm text-[#0B1730]"
        >
          <option value="all">All Brands</option>
          {SMARTPHONE_BRANDS.map((b) => (
            <option key={b.name} value={b.slug}>
              {b.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white border border-[#0B1730]/12 text-sm text-[#0B1730]"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white border border-[#0B1730]/12 text-sm text-[#0B1730]"
        />
      </GlassCard>

      {loading ? (
        <LoadingSpinner label="Loading sales records..." />
      ) : sales.length === 0 ? (
        <EmptyState
          icon={ReceiptIndianRupee}
          title="No Sales Recorded Yet"
          description="Use the Sell Phone button on any product in Manage Products to record a sale."
        />
      ) : (
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F3F8FF] text-xs uppercase text-[#475569] border-b border-[#0B1730]/10">
                <tr>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5">Customer</th>
                  <th className="px-4 py-3.5">Smartphone</th>
                  <th className="px-4 py-3.5">Qty</th>
                  <th className="px-4 py-3.5">Sold Price</th>
                  <th className="px-4 py-3.5">Profit</th>
                  <th className="px-4 py-3.5">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B1730]/8">
                {sales.map((s) => {
                  const profit = (s.soldPrice - s.purchaseCostAtSale) * s.quantity;
                  return (
                    <tr key={s._id} className="hover:bg-[#168BFF]/5">
                      <td className="px-4 py-3.5 text-xs text-[#475569] whitespace-nowrap">
                        {new Date(s.soldAt).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-[#0B1730]">{s.customer?.name}</p>
                        <p className="text-xs text-[#64748B]">{s.customer?.phoneNumber}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-[#0B1730]">
                          {s.productSnapshot?.brand} {s.productSnapshot?.model}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {s.productSnapshot?.RAM} / {s.productSnapshot?.storage}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-[#0B1730]">{s.quantity}</td>
                      <td className="px-4 py-3.5 font-bold text-[#0B1730]">
                        ₹{Number(s.soldPrice * s.quantity).toLocaleString('en-IN')}
                      </td>
                      <td
                        className={`px-4 py-3.5 font-semibold ${
                          profit >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        ₹{Number(profit).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#168BFF]/12 text-[#168BFF]">
                          {s.paymentMethod}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
