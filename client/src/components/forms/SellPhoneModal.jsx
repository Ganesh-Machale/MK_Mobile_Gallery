import { useEffect, useState } from 'react';
import GlassModal from '../common/GlassModal';
import GlassButton from '../common/GlassButton';
import ErrorMessage from '../common/ErrorMessage';
import { recordSale } from '../../services/salesService';

const PAYMENT_METHODS = ['Cash', 'UPI', 'Debit/Credit Card', 'Bank Transfer'];

export default function SellPhoneModal({ isOpen, onClose, product, onSuccess }) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [soldPrice, setSoldPrice] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (product && isOpen) {
      setCustomerName('');
      setCustomerPhone('');
      setCustomerAddress('');
      setSoldPrice(String(product.sellingPrice || ''));
      setQuantity(1);
      setPaymentMethod('Cash');
      setError('');
    }
  }, [product, isOpen]);

  if (!product) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await recordSale({
        productId: product._id,
        customerName,
        customerPhone,
        customerAddress,
        soldPrice: Number(soldPrice),
        quantity: Number(quantity),
        paymentMethod,
      });
      onSuccess?.(result);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record sale.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <GlassModal isOpen={isOpen} onClose={onClose} title="Sell Smartphone" maxWidth="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-5">
        <ErrorMessage message={error} />

        {/* Read-only Product Snapshot */}
        <div className="p-4 rounded-2xl bg-[#F3F8FF] border border-[#168BFF]/20 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#168BFF]">
            Selected Smartphone (Read-Only)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-[#64748B]">Brand:</span>{' '}
              <strong className="text-[#0B1730]">{product.brand}</strong>
            </div>
            <div>
              <span className="text-[#64748B]">Model:</span>{' '}
              <strong className="text-[#0B1730]">{product.model}</strong>
            </div>
            <div>
              <span className="text-[#64748B]">Variant:</span>{' '}
              <strong className="text-[#0B1730]">
                {product.RAM} / {product.storage}
              </strong>
            </div>
            <div>
              <span className="text-[#64748B]">MRP:</span>{' '}
              <strong className="text-[#0B1730]">₹{product.MRP?.toLocaleString('en-IN')}</strong>
            </div>
            <div>
              <span className="text-[#64748B]">Selling Price:</span>{' '}
              <strong className="text-[#0B1730]">
                ₹{product.sellingPrice?.toLocaleString('en-IN')}
              </strong>
            </div>
            <div>
              <span className="text-[#64748B]">Available Stock:</span>{' '}
              <strong className="text-[#168BFF]">{product.stock}</strong>
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Customer Name *
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Full name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Customer Phone *
            </label>
            <input
              type="tel"
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="10-digit phone number"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#475569] mb-1">
            Customer Address (Optional)
          </label>
          <input
            type="text"
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            placeholder="City / Area"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
          />
        </div>

        {/* Transaction Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Sold Price (₹) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={soldPrice}
              onChange={(e) => setSoldPrice(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Quantity *
            </label>
            <input
              type="number"
              required
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Payment Method *
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B1730]/15 text-sm text-[#0B1730] focus:outline-none focus:border-[#168BFF]"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <GlassButton variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </GlassButton>
          <GlassButton type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Confirming Sale...' : 'Confirm Sale'}
          </GlassButton>
        </div>
      </form>
    </GlassModal>
  );
}
