import api from './api';

export async function recordSale(payload) {
  const { data } = await api.post('/api/sales', payload);
  return data;
}

export async function fetchSales(params = {}) {
  const { data } = await api.get('/api/sales', { params });
  return data.sales || [];
}

export async function fetchCustomers(params = {}) {
  const { data } = await api.get('/api/customers', { params });
  return data.customers || [];
}

export async function fetchCustomerById(id) {
  const { data } = await api.get(`/api/customers/${id}`);
  return data;
}
