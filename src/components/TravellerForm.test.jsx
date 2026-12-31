import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TravellerForm } from './TravellerForm';

describe('TravellerForm', () => {
  it('shows required name and invalid email errors', async () => {
    const user = userEvent.setup();
    render(<TravellerForm onContinue={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: /continue to payment/i }));
    expect(screen.getByText(/enter the traveller name/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent(/correct the highlighted fields/i);
  });
  it('submits valid traveller details', async () => {
    const user = userEvent.setup(); const onContinue = vi.fn();
    render(<TravellerForm onContinue={onContinue} />);
    await user.type(screen.getByLabelText(/full name/i), 'Asha Rao');
    await user.type(screen.getByLabelText(/email address/i), 'asha@example.com');
    await user.click(screen.getByRole('button', { name: /continue to payment/i }));
    expect(onContinue).toHaveBeenCalledWith({ name: 'Asha Rao', email: 'asha@example.com' });
  });
  it('rejects malformed email addresses', async () => {
    const user = userEvent.setup(); const onContinue = vi.fn();
    render(<TravellerForm onContinue={onContinue} />);
    await user.type(screen.getByLabelText(/full name/i), 'Asha');
    await user.type(screen.getByLabelText(/email address/i), 'not-an-email');
    await user.click(screen.getByRole('button', { name: /continue to payment/i }));
    expect(onContinue).not.toHaveBeenCalled();
    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
  });
});
