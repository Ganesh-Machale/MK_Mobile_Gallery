const API_BASE = import.meta.env.VITE_API_URL || '';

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
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.set(key, String(value));
      }
    });

    const url = `${API_BASE}/api/products${query.toString() ? `?${query.toString()}` : ''}`;
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      return { products: [], connected: false };
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { products: [], connected: false };
    }

    const data = await response.json();
    const products = Array.isArray(data) ? data : data.products || [];
    return { products, connected: true };
  } catch {
    return { products: [], connected: false };
  }
}
