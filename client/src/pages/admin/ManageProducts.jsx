import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Archive, IndianRupee, Search, Smartphone } from 'lucide-react';
import GlassCard from '../../components/common/GlassCard';
import GlassButton from '../../components/common/GlassButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ToastNotification from '../../components/common/ToastNotification';
import SellPhoneModal from '../../components/forms/SellPhoneModal';
import { fetchPublicProducts, archiveProduct } from '../../services/productService';

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [sellTarget, setSellTarget] = useState(null);
  const [archiveTarget, setArchiveTarget] = useState(null);
  const [archiving, setArchiving] = useState(false);
  const [toast, setToast] = useState(null);

  const loadProducts = useCallback(() => {
    setLoading(true);
    fetchPublicProducts({ search: search.trim() || undefined }).then(({ products: list }) => {
      setProducts(list);
      setLoading(false);
    });
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(loadProducts, 200);
    return () => clearTimeout(timer);
  }, [loadProducts]);

  const handleArchive = async () => {
    if (!archiveTarget) return;
    setArchiving(true);
    try {
      await archiveProduct(archiveTarget._id);
      setToast({ type: 'success', message: `${archiveTarget.brand} ${archiveTarget.model} archived.` });
      setArchiveTarget(null);
      loadProducts();
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'Failed to archive product.',
      });
    } finally {
      setArchiving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
            Manage <span className="text-gradient-blue">Products</span>
          </h1>
          <p className="text-sm text-[#475569]">
            Add, edit, archive smartphones, or record a sale directly.
          </p>
        </div>
        <GlassButton to="/admin/products/new" variant="primary">
          <Plus className="w-4 h-4" />
          Add Product
        </GlassButton>
      </div>

      {/* Search */}
      <GlassCard className="p-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by brand or model..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#0B1730]/12 text-sm text-[#0B1730]"
          />
        </div>
      </GlassCard>

      {loading ? (
        <LoadingSpinner label="Loading products..." />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Smartphone}
          title="No Products Found"
          description="Add your first smartphone to start managing inventory and recording sales."
          action={
            <GlassButton to="/admin/products/new" variant="primary">
              <Plus className="w-4 h-4" />
              Add First Smartphone
            </GlassButton>
          }
        />
      ) : (
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F3F8FF] text-xs uppercase text-[#475569] border-b border-[#0B1730]/10">
                <tr>
                  <th className="px-4 py-3.5">Smartphone</th>
                  <th className="px-4 py-3.5">Variant</th>
                  <th className="px-4 py-3.5">MRP</th>
                  <th className="px-4 py-3.5">Cost</th>
                  <th className="px-4 py-3.5">Selling Price</th>
                  <th className="px-4 py-3.5">Stock</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B1730]/8">
                {products.map((p) => {
                  const thumb = p.images?.[p.primaryImageIndex || 0]?.url || p.images?.[0]?.url;
                  const low = p.stock > 0 && p.stock <= (p.lowStockThreshold ?? 2);
                  return (
                    <tr key={p._id} className="hover:bg-[#168BFF]/5 transition-colors">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#F3F8FF] border border-[#0B1730]/10 flex items-center justify-center overflow-hidden shrink-0">
                            {thumb ? (
                              <img src={thumb} alt={p.model} className="w-full h-full object-contain p-1" />
                            ) : (
                              <Smartphone className="w-4 h-4 text-[#64748B]" />
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-[#0B1730]">{p.model}</p>
                            <p className="text-xs text-[#168BFF] font-semibold">{p.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[#475569]">
                        {p.RAM} / {p.storage}
                      </td>
                      <td className="px-4 py-3.5 text-[#64748B]">
                        ₹{Number(p.MRP || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3.5 text-[#475569]">
                        ₹{Number(p.purchaseCost || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-[#0B1730]">
                        ₹{Number(p.sellingPrice || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            p.stock === 0
                              ? 'bg-rose-500/15 text-rose-700'
                              : low
                              ? 'bg-amber-500/15 text-amber-700'
                              : 'bg-emerald-500/15 text-emerald-700'
                          }`}
                        >
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            disabled={p.stock <= 0}
                            onClick={() => setSellTarget(p)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold btn-electric disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <IndianRupee className="w-3.5 h-3.5" />
                            Sell Phone
                          </button>
                          <Link
                            to={`/admin/products/${p._id}/edit`}
                            className="p-2 rounded-xl bg-white border border-[#0B1730]/12 text-[#475569] hover:text-[#168BFF]"
                            title="Edit product"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setArchiveTarget(p)}
                            className="p-2 rounded-xl bg-white border border-[#0B1730]/12 text-rose-600 hover:bg-rose-50 cursor-pointer"
                            title="Archive product"
                          >
                            <Archive className="w-4 h-4" />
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
      )}

      <SellPhoneModal
        isOpen={Boolean(sellTarget)}
        onClose={() => setSellTarget(null)}
        product={sellTarget}
        onSuccess={() => {
          setToast({ type: 'success', message: 'Sale recorded and stock updated!' });
          loadProducts();
        }}
      />

      <ConfirmDialog
        isOpen={Boolean(archiveTarget)}
        onClose={() => setArchiveTarget(null)}
        onConfirm={handleArchive}
        loading={archiving}
        title="Archive Smartphone"
        confirmText="Archive"
        message={`Archive "${archiveTarget?.brand} ${archiveTarget?.model}"? It will be hidden from the public website, while historical sales remain preserved.`}
      />

      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
