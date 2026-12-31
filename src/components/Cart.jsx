import React from 'react';
import { calculateCartTotal } from '../cart';

export function Cart({ items, onRemove, onChangeNights }) {
  const total = calculateCartTotal(items);
  return (
    <section aria-labelledby="cart-heading" className="panel">
      <h2 id="cart-heading">Your cart</h2>
      {items.length === 0 ? (
        <p role="status">Your cart is empty. Add a stay to continue.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <div>
                <strong>{item.name}</strong>
                <p>₹{item.price.toLocaleString('en-IN')} per night</p>
              </div>
              <label>
                Nights for {item.name}
                <input
                  aria-label={`Nights for ${item.name}`}
                  type="number"
                  min="1"
                  max="30"
                  value={item.quantity}
                  onChange={(event) => onChangeNights(item.id, Math.max(1, Number(event.target.value) || 1))}
                />
              </label>
              <button type="button" className="button secondary" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="total"><strong>Cart total: ₹{total.toLocaleString('en-IN')}</strong></p>
    </section>
  );
}
