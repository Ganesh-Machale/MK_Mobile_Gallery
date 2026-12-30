import { useCallback, useEffect, useState } from 'react';
import { Search, Users, Eye } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassModal from '../../components/common/GlassModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { fetchCustomers, fetchCustomerById } from '../../services/salesService';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const loadCustomers = useCallback(() => {
    setLoading(true);
    fetchCustomers({ search: search.trim() || undefined })
      .then((list) => {
        setCustomers(list);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(loadCustomers, 200);
    return () => clearTimeout(timer);
  }, [loadCustomers]);

  const openDetails = async (id) => {
    setDetailLoading(true);
    setSelected({ customer: null, purchases: [] });
    try {
      const data = await fetchCustomerById(id);
      setSelected(data);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
          Customer <span className="text-gradient-blue">Directory</span>
        </h1>
        <p className="text-sm text-[#475569]">
          View customer records, total purchases, and individual buying history.
        </p>
      </div>

      <GlassCard className="p-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name or phone..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#0B1730]/12 text-sm text-[#0B1730]"
          />
        </div>
      </GlassCard>

      {loading ? (
        <LoadingSpinner label="Loading customers..." />
      ) : customers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Customers Yet"
          description="Customers are automatically added when you record a smartphone sale."
        />
      ) : (
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F3F8FF] text-xs uppercase text-[#475569] border-b border-[#0B1730]/10">
                <tr>
                  <th className="px-4 py-3.5">Customer Name</th>
                  <th className="px-4 py-3.5">Phone Number</th>
                  <th className="px-4 py-3.5">Total Purchases</th>
                  <th className="px-4 py-3.5">Total Spent</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B1730]/8">
                {customers.map((c) => (
                  <tr key={c._id} className="hover:bg-[#168BFF]/5">
                    <td className="px-4 py-3.5 font-bold text-[#0B1730]">{c.name}</td>
                    <td className="px-4 py-3.5 text-[#475569]">{c.phoneNumber}</td>
                    <td className="px-4 py-3.5 font-semibold text-[#168BFF]">
                      {c.totalPurchases || 0}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#0B1730]">
                      ₹{Number(c.totalSpent || 0).toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => openDetails(c._id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold btn-glass cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View History
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      <GlassModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.customer?.name || 'Customer Details'}
        maxWidth="max-w-xl"
      >
        {detailLoading ? (
          <LoadingSpinner label="Loading purchase history..." />
        ) : (
          selected?.customer && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F3F8FF] border border-[#168BFF]/20 text-sm space-y-1">
                <p>
                  <span className="text-[#64748B]">Phone:</span>{' '}
                  <strong className="text-[#0B1730]">{selected.customer.phoneNumber}</strong>
                </p>
                {selected.customer.address && (
                  <p>
                    <span className="text-[#64748B]">Address:</span>{' '}
                    <strong className="text-[#0B1730]">{selected.customer.address}</strong>
                  </p>
                )}
                <p>
                  <span className="text-[#64748B]">Total Spent:</span>{' '}
                  <strong className="text-[#168BFF]">
                    ₹{Number(selected.customer.totalSpent || 0).toLocaleString('en-IN')}
                  </strong>
                </p>
              </div>

              <h4 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                Purchase History ({selected.purchases?.length || 0})
              </h4>
              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {selected.purchases?.map((p) => (
                  <div
                    key={p._id}
                    className="p-3.5 rounded-xl bg-white border border-[#0B1730]/10 flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-bold text-[#0B1730]">
                        {p.productSnapshot?.brand} {p.productSnapshot?.model}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {new Date(p.soldAt).toLocaleDateString('en-IN')} • {p.paymentMethod} • Qty:{' '}
                        {p.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-[#0B1730]">
                      ₹{Number(p.soldPrice * p.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </GlassModal>
    </div>
  );
}
