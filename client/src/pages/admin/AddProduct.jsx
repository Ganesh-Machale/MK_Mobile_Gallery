import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../../components/forms/ProductForm';
import { createProduct } from '../../services/productService';

export default function AddProduct() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (formData) => {
    setError('');
    setSubmitting(true);
    try {
      await createProduct(formData);
      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create product.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
          Add <span className="text-gradient-blue">Smartphone</span>
        </h1>
        <p className="text-sm text-[#475569]">
          Enter device details, pricing, initial stock, and upload product photos.
        </p>
      </div>
      <ProductForm onSubmit={handleCreate} submitting={submitting} error={error} />
    </div>
  );
}
