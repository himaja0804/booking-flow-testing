import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Cart } from './components/Cart';
import { TravellerForm } from './components/TravellerForm';
import { SearchResults, stays } from './components/SearchResults';
import './styles.css';

function App() {
  const [cart, setCart] = useState([]);
  const [traveller, setTraveller] = useState(null);
  const [step, setStep] = useState('search');
  const [paymentFailed, setPaymentFailed] = useState(false);
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const loggedIn = sessionStorage.getItem('skybook-user') === 'yes';

  function addStay(stay) {
    setCart((current) => current.some((item) => item.id === stay.id) ? current : [...current, { ...stay, quantity: 1 }]);
    setStep('cart');
  }
  function updateNights(id, quantity) { setCart((current) => current.map((item) => item.id === id ? { ...item, quantity } : item)); }
  function removeStay(id) { setCart((current) => current.filter((item) => item.id !== id)); }

  return <div className="app-shell">
    <header className="site-header"><a href="#main" className="brand">SkyBook</a><span>Booking Flow Test Lab</span><button className="button secondary small" onClick={() => { sessionStorage.removeItem('skybook-user'); window.location.reload(); }}>Log out</button></header>
    <main id="main" className="container">
      <p className="eyebrow">DEMO BOOKING EXPERIENCE</p>
      <h1>Find your next stay</h1>
      <nav aria-label="Booking steps" className="steps"><span aria-current={step === 'search' ? 'step' : undefined}>1. Search</span><span aria-current={step === 'cart' ? 'step' : undefined}>2. Cart</span><span aria-current={step === 'login' ? 'step' : undefined}>3. Login</span><span aria-current={step === 'traveller' ? 'step' : undefined}>4. Checkout</span><span aria-current={step === 'confirmation' ? 'step' : undefined}>5. Confirmation</span></nav>
      {step === 'search' && <><section className="search-box"><label htmlFor="destination">Destination</label><input id="destination" defaultValue="Goa" /><button className="button" onClick={() => setStep('search')}>Search stays</button></section><SearchResults onAdd={addStay} loadResults={async () => stays} /></>}
      {step === 'cart' && <><Cart items={cart} onRemove={removeStay} onChangeNights={updateNights} /><button className="button" disabled={cart.length === 0} onClick={() => setStep(loggedIn ? 'traveller' : 'login')}>Proceed to checkout</button></>}
      {step === 'login' && <section className="panel"><h2>Login to continue</h2><p>This demo uses a mock login; no password or real account is required.</p><button className="button" onClick={() => { sessionStorage.setItem('skybook-user', 'yes'); setStep('traveller'); }}>Continue as demo traveller</button><button className="button secondary" onClick={() => setStep('cart')}>Back to cart</button></section>}
      {step === 'traveller' && <TravellerForm onContinue={(details) => { setTraveller(details); setStep('payment'); }} />}
      {step === 'payment' && <section className="panel"><h2>Mock payment</h2><p>Amount to pay: ₹{total.toLocaleString('en-IN')}</p>{paymentFailed && <p role="alert">Payment failed. Please try again.</p>}<button className="button" onClick={() => { setPaymentFailed(false); setStep('confirmation'); }}>Pay successfully (mock)</button><button className="button secondary" onClick={() => setPaymentFailed(true)}>Simulate payment failure</button></section>}
      {step === 'confirmation' && <section className="panel confirmation"><h2>Booking confirmed!</h2><p role="status">Your demo booking is confirmed for {traveller?.name || 'Demo Traveller'}.</p><p>Confirmation reference: SB-DEMO-2026</p><button className="button" onClick={() => { setCart([]); setTraveller(null); setStep('search'); }}>Book another stay</button></section>}
      <footer><span>Demo only · Mock data · No real booking or payment</span></footer>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
