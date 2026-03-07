import React, { useState } from 'react';
import { submitContact } from '../services/contactApi';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  address: '',
  message: '',
};

function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('Sending...');

    try {
      await submitContact(form);
      setForm(INITIAL_FORM);
      setStatus('Message submitted. We will contact you soon.');
    } catch (error) {
      setStatus(error.message || 'Unable to submit contact form.');
    }
  }

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <section>
      <h1 className="page-title">Contact Us</h1>
      <p className="page-subtitle">Send your inquiry and our team will reply.</p>
      <form className="form" onSubmit={handleSubmit}>
        <input className="input" required placeholder="Full Name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} />
        <input className="input" required type="email" placeholder="Email" value={form.email} onChange={(e) => update('email', e.target.value)} />
        <input className="input" required placeholder="Mobile Number" value={form.mobile} onChange={(e) => update('mobile', e.target.value)} />
        <input className="input" required placeholder="Address" value={form.address} onChange={(e) => update('address', e.target.value)} />
        <textarea className="input" required placeholder="Message" rows="5" value={form.message} onChange={(e) => update('message', e.target.value)} />
        <button className="btn" type="submit">Submit</button>
      </form>
      {status ? <p>{status}</p> : null}
    </section>
  );
}

export default ContactPage;
