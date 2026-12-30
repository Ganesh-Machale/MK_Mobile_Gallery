import { useState } from 'react';
import { Upload, X, Star, Plus, Trash2 } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import GlassButton from '../common/GlassButton';
import ErrorMessage from '../common/ErrorMessage';
import { SMARTPHONE_BRANDS } from '../../data/brands';

export default function ProductForm({ initialData = null, onSubmit, submitting = false, error = '' }) {
  const isEdit = Boolean(initialData);

  const [brand, setBrand] = useState(initialData?.brand || 'Apple');
  const [model, setModel] = useState(initialData?.model || '');
  const [RAM, setRAM] = useState(initialData?.RAM || '8GB');
  const [storage, setStorage] = useState(initialData?.storage || '128GB');
  const [color, setColor] = useState(initialData?.color || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [MRP, setMRP] = useState(initialData?.MRP ?? '');
  const [purchaseCost, setPurchaseCost] = useState(initialData?.purchaseCost ?? '');
  const [sellingPrice, setSellingPrice] = useState(initialData?.sellingPrice ?? '');
  const [stock, setStock] = useState(initialData?.stock ?? 0);
  const [lowStockThreshold, setLowStockThreshold] = useState(initialData?.lowStockThreshold ?? 2);

  // Specifications array of { key, value }
  const initialSpecs = initialData?.specifications
    ? Object.entries(initialData.specifications).map(([key, value]) => ({ key, value }))
    : [
        { key: 'Display', value: '' },
        { key: 'Processor', value: '' },
        { key: 'Camera', value: '' },
        { key: 'Battery', value: '' },
      ];
  const [specs, setSpecs] = useState(initialSpecs);

  // Existing images (edit mode) + new files
  const [existingImages, setExistingImages] = useState(initialData?.images || []);
  const [removedPublicIds, setRemovedPublicIds] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [primaryImageIndex, setPrimaryImageIndex] = useState(initialData?.primaryImageIndex || 0);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    setNewFiles((prev) => [...prev, ...files].slice(0, 6));
  };

  const removeExistingImage = (idx) => {
    const target = existingImages[idx];
    if (target?.publicId) {
      setRemovedPublicIds((prev) => [...prev, target.publicId]);
    }
    setExistingImages((prev) => prev.filter((_, i) => i !== idx));
    setPrimaryImageIndex(0);
  };

  const removeNewFile = (idx) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== idx));
    setPrimaryImageIndex(0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('brand', brand);
    formData.append('model', model);
    formData.append('RAM', RAM);
    formData.append('storage', storage);
    formData.append('color', color);
    formData.append('description', description);
    formData.append('MRP', MRP);
    formData.append('purchaseCost', purchaseCost);
    formData.append('sellingPrice', sellingPrice);
    formData.append('lowStockThreshold', lowStockThreshold);
    formData.append('primaryImageIndex', primaryImageIndex);

    if (!isEdit) {
      formData.append('stock', stock);
    }

    const specsObj = {};
    specs.forEach((s) => {
      if (s.key.trim() && s.value.trim()) {
        specsObj[s.key.trim()] = s.value.trim();
      }
    });
    formData.append('specifications', JSON.stringify(specsObj));

    if (removedPublicIds.length > 0) {
      formData.append('removePublicIds', JSON.stringify(removedPublicIds));
    }

    newFiles.forEach((file) => {
      formData.append('images', file);
    });

    onSubmit(formData);
  };

  const allPreviewImages = [
    ...existingImages.map((img, i) => ({
      url: img.url,
      type: 'existing',
      idx: i,
    })),
    ...newFiles.map((file, i) => ({
      url: URL.createObjectURL(file),
      type: 'new',
      idx: i,
    })),
  ];

  const discountPreview =
    MRP && sellingPrice && Number(MRP) > Number(sellingPrice)
      ? Math.round(((Number(MRP) - Number(sellingPrice)) / Number(MRP)) * 100)
      : 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ErrorMessage message={error} />

      {/* Basic Details */}
      <GlassCard className="p-6 space-y-4">
        <h2 className="text-base font-bold text-[#0B1730]">Device Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Brand *</label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            >
              {SMARTPHONE_BRANDS.map((b) => (
                <option key={b.name} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Model *</label>
            <input
              type="text"
              required
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g., iPhone 15 Pro"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Color *</label>
            <input
              type="text"
              required
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="e.g., Natural Titanium"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">RAM *</label>
            <input
              type="text"
              required
              value={RAM}
              onChange={(e) => setRAM(e.target.value)}
              placeholder="e.g., 8GB"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Storage *</label>
            <input
              type="text"
              required
              value={storage}
              onChange={(e) => setStorage(e.target.value)}
              placeholder="e.g., 256GB"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Low Stock Alert Threshold
            </label>
            <input
              type="number"
              min="0"
              value={lowStockThreshold}
              onChange={(e) => setLowStockThreshold(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#475569] mb-1">Description</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Key highlights of this smartphone..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
          />
        </div>
      </GlassCard>

      {/* Pricing & Stock */}
      <GlassCard className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0B1730]">Pricing & Stock</h2>
          {discountPreview > 0 && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-700">
              Customer Discount: {discountPreview}% OFF
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">MRP (₹) *</label>
            <input
              type="number"
              required
              min="0"
              value={MRP}
              onChange={(e) => setMRP(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Purchase Cost (₹) *
            </label>
            <input
              type="number"
              required
              min="0"
              value={purchaseCost}
              onChange={(e) => setPurchaseCost(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Selling Price (₹) *
            </label>
            <input
              type="number"
              required
              min="0"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
            />
          </div>
          {!isEdit && (
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Initial Stock Quantity *
              </label>
              <input
                type="number"
                required
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
              />
            </div>
          )}
        </div>
      </GlassCard>

      {/* Specifications */}
      <GlassCard className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0B1730]">Specifications</h2>
          <GlassButton
            variant="secondary"
            onClick={() => setSpecs((prev) => [...prev, { key: '', value: '' }])}
            className="px-3 py-1.5 text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Spec
          </GlassButton>
        </div>
        <div className="space-y-2.5">
          {specs.map((spec, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2.5 items-center">
              <input
                type="text"
                value={spec.key}
                onChange={(e) =>
                  setSpecs((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, key: e.target.value } : item))
                  )
                }
                placeholder="Spec name (e.g., Display)"
                className="col-span-5 px-3 py-2 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
              />
              <input
                type="text"
                value={spec.value}
                onChange={(e) =>
                  setSpecs((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item))
                  )
                }
                placeholder="Value (e.g., 6.1-inch OLED)"
                className="col-span-6 px-3 py-2 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730]"
              />
              <button
                type="button"
                onClick={() => setSpecs((prev) => prev.filter((_, i) => i !== idx))}
                className="col-span-1 p-2 text-rose-600 hover:bg-rose-500/10 rounded-xl flex justify-center cursor-pointer"
                aria-label="Remove specification"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Images */}
      <GlassCard className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#0B1730]">Product Images (Cloudinary)</h2>
            <p className="text-xs text-[#64748B]">
              Upload up to 6 images (JPEG, PNG, WebP, max 5 MB each). Click the star to set primary.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold btn-glass cursor-pointer">
            <Upload className="w-4 h-4 text-[#168BFF]" />
            Select Images
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {allPreviewImages.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {allPreviewImages.map((item, globalIdx) => {
              const isPrimary = globalIdx === primaryImageIndex;
              return (
                <div
                  key={`${item.type}-${item.idx}`}
                  className={`relative rounded-2xl p-2 bg-[#F3F8FF] border-2 ${
                    isPrimary ? 'border-[#168BFF]' : 'border-transparent'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={`Preview ${globalIdx + 1}`}
                    className="w-full h-24 object-contain rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setPrimaryImageIndex(globalIdx)}
                    className={`absolute top-1.5 left-1.5 p-1 rounded-lg cursor-pointer ${
                      isPrimary
                        ? 'bg-[#168BFF] text-white'
                        : 'bg-white/85 text-[#64748B] hover:text-[#168BFF]'
                    }`}
                    title="Set as primary image"
                  >
                    <Star className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      item.type === 'existing'
                        ? removeExistingImage(item.idx)
                        : removeNewFile(item.idx)
                    }
                    className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-white/85 text-rose-600 hover:bg-rose-600 hover:text-white cursor-pointer"
                    title="Remove image"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>

      <div className="flex justify-end">
        <GlassButton type="submit" variant="primary" disabled={submitting} className="px-7 py-3">
          {submitting
            ? 'Saving Smartphone...'
            : isEdit
            ? 'Update Smartphone'
            : 'Add Smartphone'}
        </GlassButton>
      </div>
    </form>
  );
}
