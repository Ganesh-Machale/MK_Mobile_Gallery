import api from './api';

export const NEW_ARRIVAL_DAYS = 14;

export function isNewArrival(createdAt) {
  if (!createdAt) return false;
  const created = new Date(createdAt).getTime();
  if (Number.isNaN(created)) return false;
  const cutoff = Date.now() - NEW_ARRIVAL_DAYS * 24 * 60 * 60 * 1000;
  return created >= cutoff;
}

export async function fetchPublicProducts(params = {}) {
  try {
    const { data } = await api.get('/api/products', { params });
    const products = Array.isArray(data) ? data : data.products || [];
    return { products, connected: true };
  } catch {
    return { products: [], connected: false };
  }
}

export async function fetchProductById(id) {
  const { data } = await api.get(`/api/products/${id}`);
  return data.product;
}

export async function createProduct(formData) {
  const { data } = await api.post('/api/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.product;
}

export async function updateProduct(id, formData) {
  const { data } = await api.put(`/api/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.product;
}

export async function archiveProduct(id) {
  const { data } = await api.delete(`/api/products/${id}`);
  return data;
}
