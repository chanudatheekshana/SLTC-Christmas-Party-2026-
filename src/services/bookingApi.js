import api from './api';

// Page ticket id -> ticket_type value the backend expects
const BACKEND_TICKET_TYPES = {
  'general-phase-1': 'general',
  'vip-staff': 'vip',
};

// Same fields and format as the Vue app
export async function submitBooking({ ticketType, name, email, slip }) {
  const data = new FormData();
  data.append('buyer_name', name.trim());
  data.append('buyer_email', email.trim());
  data.append('ticket_type', BACKEND_TICKET_TYPES[ticketType] ?? ticketType);
  data.append('slip_image', slip);

  try {
    // axios sets the multipart header (with boundary) for FormData
    const response = await api.post('/tickets/upload/', data);
    return response.data;
  } catch (err) {
    if (!err.response) {
      throw new Error('Could not reach the server. Please check your connection and try again.');
    }
    const body = err.response.data;
    // An HTML error page arrives as a string, so don't show it to the user
    const message =
      body && typeof body === 'object' ? Object.values(body).flat().join(' ') : '';
    throw new Error(message || 'Something went wrong. Please try again.');
  }
}