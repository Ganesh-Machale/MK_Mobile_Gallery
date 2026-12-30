import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../../components/forms/ProductForm';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { fetchProductById, updateProduct } from '../../services/productService';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load product.');
        setLoading(false);
      });
  }, [id]);

  const handleUpdate = async (formData) => {
    setError('');
    setSubmitting(true);
    try {
      await updateProduct(id, formData);
      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update product.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading smartphone..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1730]">
          Edit <span className="text-gradient-blue">Smartphone</span>
        </h1>
        <p className="text-sm text-[#475569]">
          Update specifications, pricing, or images for {product?.brand} {product?.model}.
        </p>
      </div>
      {product ? (
        <ProductForm
          initialData={product}
          onSubmit={handleUpdate}
          submitting={submitting}
          error={error}
        />
      ) : (
        <ErrorMessage message={error} />
      )}
    </div>
  );
}
