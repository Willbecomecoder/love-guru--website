/**
 * whatsapp.js — WhatsApp ordering helper
 *
 * To change the WhatsApp number without touching code:
 *   1. Open admin.html
 *   2. Enter the number in the "WhatsApp Number" field and save.
 *   The number is stored in localStorage under the key 'lg_whatsapp'.
 *
 * Number format: country code + number, no + or spaces.
 * Example: "919876543210" for Indian number +91 98765 43210
 */

/**
 * Opens a WhatsApp chat with a pre-filled order message.
 * @param {string} name  - Product name
 * @param {number} price - Product price (numeric)
 */
function orderOnWhatsApp(name, price) {
  // Read from localStorage first; fall back to the default in products.js
  const number = localStorage.getItem('lg_whatsapp') || WHATSAPP_NUMBER_DEFAULT;

  const message = `Hi! I want to order: ${name} - ₹${price.toLocaleString('en-IN')}`;
  const encoded = encodeURIComponent(message);

  window.open(`https://wa.me/${number}?text=${encoded}`, '_blank', 'noopener');
}
