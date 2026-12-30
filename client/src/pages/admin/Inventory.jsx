import { useCallback, useEffect, useState } from 'react';
import { Boxes, AlertTriangle, PackageX, PlusCircle, Sliders } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import GlassModal from '../../components/common/GlassModal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import ToastNotification from '../../components/common/ToastNotification';
import { fetchInventoryOverview, addStock, adjustStock } from '../../services/inventoryService';

export default function Inventory() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalMode, setModalMode] = useState(null); // 'add' | 'adjust'
  const [targetProduct, setTargetProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adjustType, setAdjustType] = useState('DAMAGED');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const loadOverview = useCallback(() => {
    setLoading(true);
    fetchInventoryOverview()
      .then((data) => {
        setOverview(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const openModal = (mode, product) => {
    setModalMode(mode);
    setTargetProduct(product);
    setQuantity(mode === 'add' ? 5 : -1);
    setAdjustType('DAMAGED');
    setReason('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (modalMode === 'add') {
        await addStock({
          productId: targetProduct._id,
          quantity: Number(quantity),
          reason: reason || 'New stock purchase',
        });
        setToast({ type: 'success', message: 'Stock added successfully.' });
      } else {
        await adjustStock({
          productId: targetProduct._id,
          transactionType: adjustType,
          quantityChange: Number(quantity),
          reason: reason || `Stock ${adjustType.toLowerCase()}`,
        });
        setToast({ type: 'success', message: 'Stock adjusted successfully.' });
      }
      setModalMode(null);
      loadOverview();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update stock.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading inventory overview..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
          Inventory <span className="text-gradient-blue">Management</span>
        </h1>
        <p className="text-sm text-[#475569]">
          Monitor stock levels, low-stock warnings, and add or adjust inventory quantities.
        </p>
      </div>

      {overview && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard title="Active Models" value={overview.totalProducts} icon={Boxes} tone="blue" />
            <StatCard
              title="Available Units"
              value={overview.totalAvailableUnits}
              icon={Boxes}
              tone="emerald"
            />
            <StatCard
              title="Low Stock Alerts"
              value={overview.lowStockCount}
              icon={AlertTriangle}
              tone="amber"
            />
            <StatCard
              title="Out of Stock"
              value={overview.outOfStockCount}
              icon={PackageX}
              tone="rose"
            />
          </div>

          <GlassCard className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F3F8FF] text-xs uppercase text-[#475569] border-b border-[#0B1730]/10">
                  <tr>
                    <th className="px-4 py-3.5">Smartphone</th>
                    <th className="px-4 py-3.5">Variant</th>
                    <th className="px-4 py-3.5">Available Stock</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Stock Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1730]/8">
                  {overview.products?.map((p) => {
                    const isOut = p.stock === 0;
                    const isLow = !isOut && p.stock <= (p.lowStockThreshold ?? 2);
                    return (
                      <tr key={p._id} className="hover:bg-[#168BFF]/5">
                        <td className="px-4 py-3.5 font-bold text-[#0B1730]">
                          {p.brand} {p.model}
                        </td>
                        <td className="px-4 py-3.5 text-[#475569]">
                          {p.RAM} / {p.storage}
                        </td>
                        <td className="px-4 py-3.5 font-extrabold text-[#0B1730]">{p.stock}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              isOut
                                ? 'bg-rose-500/15 text-rose-700'
                                : isLow
                                ? 'bg-amber-500/15 text-amber-700'
                                : 'bg-emerald-500/15 text-emerald-700'
                            }`}
                          >
                            {isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'Healthy'}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => openModal('add', p)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold btn-electric cursor-pointer"
                            >
                              <PlusCircle className="w-3.5 h-3.5" />
                              Add Stock
                            </button>
                            <button
                              type="button"
                              onClick={() => openModal('adjust', p)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold btn-glass cursor-pointer"
                            >
                              <Sliders className="w-3.5 h-3.5" />
                              Adjust
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </>
      )}

      <GlassModal
        isOpen={Boolean(modalMode)}
        onClose={() => setModalMode(null)}
        title={
          modalMode === 'add'
            ? `Add Stock — ${targetProduct?.brand} ${targetProduct?.model}`
            : `Adjust Stock — ${targetProduct?.brand} ${targetProduct?.model}`
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <ErrorMessage message={error} />
          <p className="text-xs text-[#475569]">
            Current available stock: <strong className="text-[#0B1730]">{targetProduct?.stock}</strong>
          </p>

          {modalMode === 'adjust' && (
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Adjustment Type
              </label>
              <select
                value={adjustType}
                onChange={(e) => setAdjustType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
              >
                <option value="DAMAGED">DAMAGED (Use negative number, e.g., -1)</option>
                <option value="RETURN">RETURN (Use positive number, e.g., 1)</option>
                <option value="MANUAL_ADJUSTMENT">MANUAL_ADJUSTMENT (+ or -)</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              {modalMode === 'add' ? 'Quantity to Add *' : 'Quantity Change (e.g., -1 or 2) *'}
            </label>
            <input
              type="number"
              required
              min={modalMode === 'add' ? 1 : undefined}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Reason</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Optional note..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <GlassButton variant="secondary" onClick={() => setModalMode(null)}>
              Cancel
            </GlassButton>
            <GlassButton type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Stock Update'}
            </GlassButton>
          </div>
        </form>
      </GlassModal>

      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
