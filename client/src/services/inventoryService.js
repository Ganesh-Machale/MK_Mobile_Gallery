import api from './api';

export async function fetchInventoryOverview() {
  const { data } = await api.get('/api/inventory');
  return data.overview;
}

export async function addStock(payload) {
  const { data } = await api.post('/api/inventory/add-stock', payload);
  return data;
}

export async function adjustStock(payload) {
  const { data } = await api.post('/api/inventory/adjust-stock', payload);
  return data;
}

export async function fetchStockHistory(params = {}) {
  const { data } = await api.get('/api/inventory/history', { params });
  return data.transactions || [];
}

export async function fetchDashboardStats() {
  const { data } = await api.get('/api/dashboard/stats');
  return data.stats;
}

export async function fetchSalesOverview() {
  const { data } = await api.get('/api/dashboard/sales-overview');
  return data.overview;
}
