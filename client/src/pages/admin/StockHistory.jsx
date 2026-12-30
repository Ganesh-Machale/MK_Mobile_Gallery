import { useEffect, useState } from 'react';
import { History } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { fetchStockHistory } from '../../services/inventoryService';

const TYPES = ['all', 'PURCHASE', 'SALE', 'RETURN', 'DAMAGED', 'MANUAL_ADJUSTMENT'];

export default function StockHistory() {
  const [transactions, setTransactions] = useState([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchStockHistory({
      transactionType: typeFilter !== 'all' ? typeFilter : undefined,
    })
      .then((list) => {
        setTransactions(list);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [typeFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
            Stock <span className="text-gradient-blue">History</span>
          </h1>
          <p className="text-sm text-[#475569]">
            Complete audit log of every purchase, sale, return, and stock adjustment.
          </p>
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/12 text-sm text-[#0B1730]"
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t === 'all' ? 'All Transaction Types' : t}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading stock movements..." />
      ) : transactions.length === 0 ? (
        <EmptyState
          icon={History}
          title="No Stock Movements Found"
          description="Stock transactions will appear here automatically as you add stock or record sales."
        />
      ) : (
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F3F8FF] text-xs uppercase text-[#475569] border-b border-[#0B1730]/10">
                <tr>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5">Product</th>
                  <th className="px-4 py-3.5">Type</th>
                  <th className="px-4 py-3.5">Change</th>
                  <th className="px-4 py-3.5">Prev → New</th>
                  <th className="px-4 py-3.5">Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B1730]/8">
                {transactions.map((tx) => (
                  <tr key={tx._id} className="hover:bg-[#168BFF]/5">
                    <td className="px-4 py-3.5 text-xs text-[#475569] whitespace-nowrap">
                      {new Date(tx.createdAt).toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#0B1730]">
                      {tx.product?.brand} {tx.product?.model}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#168BFF]/12 text-[#168BFF]">
                        {tx.transactionType}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-3.5 font-bold ${
                        tx.quantityChange > 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {tx.quantityChange > 0 ? `+${tx.quantityChange}` : tx.quantityChange}
                    </td>
                    <td className="px-4 py-3.5 text-[#475569]">
                      {tx.previousStock} → <strong className="text-[#0B1730]">{tx.updatedStock}</strong>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#475569]">{tx.reason || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
