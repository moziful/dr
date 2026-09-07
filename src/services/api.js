const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Health Check
export const fetchHealth = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/health`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch {
    return { status: 'offline' };
  }
};

// Users / Doctors
export const fetchUsers = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/users`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch users');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.error('fetchUsers error:', err);
    return [];
  }
};

// Available Time Slots
export const fetchAvailableSlots = async (date) => {
  const queryDate = date || new Date().toISOString().split('T')[0];
  const res = await fetch(`${API_BASE_URL}/appointments/slots?date=${queryDate}`, {
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Failed to load slots');
  const json = await res.json();
  return json.data || [];
};

// Appointments
export const fetchAppointments = async (filters = {}) => {
  let url = `${API_BASE_URL}/appointments`;
  const params = new URLSearchParams();
  if (filters.date) params.append('date', filters.date);
  if (filters.status) params.append('status', filters.status);
  if (params.toString()) url += `?${params.toString()}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch appointments');
  const json = await res.json();
  return json.data || [];
};

export const createAppointment = async (appointmentData) => {
  const res = await fetch(`${API_BASE_URL}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(appointmentData)
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Failed to book appointment');
  }
  return json.data;
};

export const updateAppointmentStatus = async (id, status) => {
  const res = await fetch(`${API_BASE_URL}/appointments/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Failed to update status');
  }
  return json.data;
};

// Smart Queue
export const fetchActiveQueue = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/queue/active`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch queue');
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.error('fetchActiveQueue error:', err);
    return null;
  }
};

export const advanceQueue = async () => {
  const res = await fetch(`${API_BASE_URL}/queue/next`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to advance queue');
  return json.data;
};

// Prescriptions
export const fetchPrescriptions = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/prescriptions`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch prescriptions');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.error('fetchPrescriptions error:', err);
    return [];
  }
};
