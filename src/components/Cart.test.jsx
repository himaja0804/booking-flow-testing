import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Cart } from './Cart';

const sample = [{ id: 'a', name: 'Palm Grove Hotel', price: 1000, quantity: 2 }];

describe('Cart component', () => {
  it('shows empty state', () => {
    render(<Cart items={[]} onRemove={vi.fn()} onChangeNights={vi.fn()} />);
    expect(screen.getByRole('status')).toHaveTextContent(/cart is empty/i);
    expect(screen.getByText(/Cart total: ₹0/)).toBeInTheDocument();
  });
  it('renders items and their total', () => {
    render(<Cart items={sample} onRemove={vi.fn()} onChangeNights={vi.fn()} />);
    expect(screen.getByText('Palm Grove Hotel')).toBeInTheDocument();
    expect(screen.getByText(/Cart total: ₹2,000/)).toBeInTheDocument();
  });
  it('calls remove callback', async () => {
    const user = userEvent.setup(); const onRemove = vi.fn();
    render(<Cart items={sample} onRemove={onRemove} onChangeNights={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: 'Remove Palm Grove Hotel' }));
    expect(onRemove).toHaveBeenCalledWith('a');
  });
  it('calls change nights callback', async () => {
    const user = userEvent.setup(); const onChangeNights = vi.fn();
    render(<Cart items={sample} onRemove={vi.fn()} onChangeNights={onChangeNights} />);
    await user.clear(screen.getByRole('spinbutton', { name: 'Nights for Palm Grove Hotel' }));
    await user.type(screen.getByRole('spinbutton', { name: 'Nights for Palm Grove Hotel' }), '4');
    expect(onChangeNights).toHaveBeenLastCalledWith('a', 4);
  });
});
