/**
 * UI-only booking service adapter.
 * When connecting your existing backend later, set VITE_BOOKING_API_URL in your
 * environment or update the endpoint path below to match your existing API contract.
 */
export async function submitBooking({
  ticketId,
  ticketName,
  unitPrice,
  quantity,
  totalAmount,
  fullName,
  email,
  phone,
  slipFile,
}) {
  const apiUrl = import.meta.env.VITE_BOOKING_API_URL;

  const payload = new FormData();
  payload.append('ticketType', ticketId);
  payload.append('ticketName', ticketName);
  payload.append('unitPrice', String(unitPrice));
  payload.append('quantity', String(quantity));
  payload.append('totalAmount', String(totalAmount));
  payload.append('fullName', fullName.trim());
  payload.append('email', email.trim());
  payload.append('phone', phone.trim());
  if (slipFile) {
    payload.append('paymentSlip', slipFile);
  }

  if (apiUrl) {
    const response = await fetch(apiUrl, {
      method: 'POST',
      body: payload,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Booking request failed (${response.status}).`);
    }

    return response.json();
  }

  // UI-only preview mode when no backend URL is configured
  await new Promise((resolve) => setTimeout(resolve, 900));

  return {
    mode: 'ui-preview',
    referenceId: `SLTC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    message:
      'Booking form validated in UI preview mode. Connect VITE_BOOKING_API_URL to submit to your backend.',
  };
}
