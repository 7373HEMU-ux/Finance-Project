const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';

export async function fetchStats() {
  const res = await fetch(`${API_BASE}/api/stats`);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to fetch stats: ${res.status} ${errorText}`);
  }
  return res.json();
}

export async function fetchInvoiceTrends() {
  const res = await fetch(`${API_BASE}/api/invoice-trends`);
  if (!res.ok) throw new Error('Failed to fetch invoice trends');
  return res.json();
}

export async function fetchTopVendors() {
  const res = await fetch(`${API_BASE}/api/vendors/top10`);
  if (!res.ok) throw new Error('Failed to fetch top vendors');
  return res.json();
}

export async function fetchCategorySpend() {
  const res = await fetch(`${API_BASE}/api/category-spend`);
  if (!res.ok) throw new Error('Failed to fetch category spend');
  return res.json();
}

export async function fetchCashOutflow(startDate?: string, endDate?: string) {
  const params = new URLSearchParams();
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);
  const res = await fetch(`${API_BASE}/api/cash-outflow?${params}`);
  if (!res.ok) throw new Error('Failed to fetch cash outflow');
  return res.json();
}

export async function fetchInvoices(params?: {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}) {
  const queryParams = new URLSearchParams();
  if (params?.search) queryParams.append('search', params.search);
  if (params?.status) queryParams.append('status', params.status);
  if (params?.page) queryParams.append('page', params.page.toString());
  if (params?.limit) queryParams.append('limit', params.limit.toString());
  if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
  if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);

  const res = await fetch(`${API_BASE}/api/invoices?${queryParams}`);
  if (!res.ok) throw new Error('Failed to fetch invoices');
  return res.json();
}

export async function chatWithData(query: string) {
  const res = await fetch(`${API_BASE}/api/chat-with-data`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) {
    let errorData;
    try {
      errorData = await res.json();
    } catch {
      errorData = { message: `HTTP ${res.status}: ${res.statusText}` };
    }
    
    // Extract error message from various possible fields
    const errorMessage = errorData.detail || errorData.message || errorData.error || `HTTP ${res.status}: ${res.statusText}`;
    const error = new Error(errorMessage);
    (error as any).response = res;
    (error as any).errorData = errorData;
    (error as any).status = res.status;
    throw error;
  }
  return res.json();
}

