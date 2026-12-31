import React, { useState } from 'react';

export function TravellerForm({ onContinue }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (!name.trim()) next.name = 'Enter the traveller name.';
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = 'Enter a valid email address.';
    setErrors(next);
    if (Object.keys(next).length === 0) onContinue({ name: name.trim(), email: email.trim() });
  }

  return (
    <form className="panel form" onSubmit={submit} noValidate>
      <h2>Traveller details</h2>
      <label htmlFor="traveller-name">Full name</label>
      <input id="traveller-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
      {errors.name && <p id="name-error" className="error">{errors.name}</p>}
      <label htmlFor="traveller-email">Email address</label>
      <input id="traveller-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
      {errors.email && <p id="email-error" className="error">{errors.email}</p>}
      {Object.keys(errors).length > 0 && <p role="alert">Please correct the highlighted fields.</p>}
      <button className="button" type="submit">Continue to payment</button>
    </form>
  );
}
