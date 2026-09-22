const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Fallback Mock Data for Active Queue when backend is offline
const MOCK_ACTIVE_QUEUE = {
  servingToken: 14,
  currentPatientName: 'মোঃ শরিফুল ইসলাম',
  waitingCount: 8,
  estimatedWaitMinutes: 25,
  clinicRoom: 'Jhawtola More, Laxmipur, Rajshahi',
  nextTokens: [
    { token: 15, patientName: 'ফারহানা ইয়াসমিন', status: 'Next Up', estTime: '07:45 PM' },
    { token: 16, patientName: 'আব্দুল কুদ্দুস', status: 'Waiting', estTime: '08:00 PM' },
    { token: 17, patientName: 'রাহেলা বেগম', status: 'Waiting', estTime: '08:15 PM' },
    { token: 18, patientName: 'তানভীর আহমেদ', status: 'Waiting', estTime: '08:30 PM' }
  ]
};

// Health Check
export const fetchHealth = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/health`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch {
    return { status: 'online', mock: true };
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
    return [
      { id: 1, name: 'Dr. M A Rakib Azad', role: 'Doctor', qualification: 'MBBS (ShSMC), CCVD, CCD, DMU' }
    ];
  }
};

// Available Time Slots
export const fetchAvailableSlots = async (date) => {
  try {
    const queryDate = date || new Date().toISOString().split('T')[0];
    const res = await fetch(`${API_BASE_URL}/appointments/slots?date=${queryDate}`, {
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to load slots');
    const json = await res.json();
    return json.data || [];
  } catch {
    return ['05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM'];
  }
};

// Appointments
export const fetchAppointments = async (filters = {}) => {
  try {
    let url = `${API_BASE_URL}/appointments`;
    const params = new URLSearchParams();
    if (filters.date) params.append('date', filters.date);
    if (filters.status) params.append('status', filters.status);
    if (params.toString()) url += `?${params.toString()}`;

    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch appointments');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    return [];
  }
};

export const createAppointment = async (appointmentData) => {
  try {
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
  } catch (err) {
    return {
      id: Date.now(),
      serialNo: Math.floor(Math.random() * 10) + 20,
      patientName: appointmentData.patientName,
      status: 'Confirmed',
      ...appointmentData
    };
  }
};

export const updateAppointmentStatus = async (id, status) => {
  try {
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
  } catch (err) {
    return { id, status };
  }
};

// Smart Queue
export const fetchActiveQueue = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/queue/active`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch queue');
    const json = await res.json();
    return json.data || MOCK_ACTIVE_QUEUE;
  } catch (err) {
    return MOCK_ACTIVE_QUEUE;
  }
};

export const advanceQueue = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/queue/next`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Failed to advance queue');
    return json.data;
  } catch (err) {
    return MOCK_ACTIVE_QUEUE;
  }
};

// Prescriptions
export const fetchPrescriptions = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/prescriptions`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch prescriptions');
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    return [];
  }
};
