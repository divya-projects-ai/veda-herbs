import React, { useEffect, useState } from 'react';
import { createWhatsAppRedirect, getCheckoutSettings } from '../services/checkoutApi';

function CheckoutPage() {
  const [form, setForm] = useState({ fullName: '', mobile: '', address: '' });
  const [couponCode, setCouponCode] = useState('');
  const [settings, setSettings] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    getCheckoutSettings().then(setSettings).catch(() => setSettings({ paymentEnabled: false, checkoutMode: 'whatsapp_redirect' }));
  }, []);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleAddressContinue(event) {
    event.preventDefault();
    setStatus('Processing...');

    if (settings?.checkoutMode === 'whatsapp_redirect') {
      const payload = {
        fullName: form.fullName,
        mobile: form.mobile,
        address: form.address,
        couponCode,
        items: [
          { name: 'Moringa Powder', qty: 1, price: 319 },
          { name: 'Amla Powder', qty: 1, price: 249 },
        ],
      };

      try {
        const { redirectUrl } = await createWhatsAppRedirect(payload);
        window.location.href = redirectUrl;
      } catch (error) {
        setStatus(error.message || 'Unable to redirect to WhatsApp.');
      }

      return;
    }

    setStatus('Online payment mode enabled. Stripe and Google Pay integration next.');
  }

  return (
    <section>
      <h1 className="page-title">Checkout</h1>
      <p className="page-subtitle">Address step first, then mode-based payment flow.</p>
      <form className="form" onSubmit={handleAddressContinue}>
        <input className="input" required placeholder="Full Name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} />
        <input className="input" required placeholder="Mobile Number" value={form.mobile} onChange={(e) => update('mobile', e.target.value)} />
        <textarea className="input" required rows="4" placeholder="Address" value={form.address} onChange={(e) => update('address', e.target.value)} />
        <input className="input" placeholder="Coupon code (optional)" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />
        {settings?.paymentEnabled ? <p>Payment options available after address step.</p> : <p>Payment UI currently hidden by backend settings.</p>}
        <button className="btn" type="submit">Continue</button>
      </form>
      {status ? <p>{status}</p> : null}
    </section>
  );
}

export default CheckoutPage;
