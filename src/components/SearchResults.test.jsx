import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchResults } from './SearchResults';

afterEach(() => vi.restoreAllMocks());

describe('SearchResults', () => {
  it('shows loading state before results resolve', () => {
    render(<SearchResults onAdd={vi.fn()} loadResults={() => new Promise(() => {})} />);
    expect(screen.getByRole('status')).toHaveTextContent(/loading stays/i);
  });
  it('shows results and adds a selected stay', async () => {
    const user = userEvent.setup(); const onAdd = vi.fn();
    render(<SearchResults onAdd={onAdd} loadResults={async () => [{ id: '1', name: 'Test Hotel', city: 'Goa', price: 1000 }]} />);
    await user.click(await screen.findByRole('button', { name: /add to cart/i }));
    expect(onAdd).toHaveBeenCalledWith(expect.objectContaining({ name: 'Test Hotel' }));
  });
  it('shows error and retries after a failed request', async () => {
    const user = userEvent.setup(); const loadResults = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce([]);
    render(<SearchResults onAdd={vi.fn()} loadResults={loadResults} />);
    expect(await screen.findByRole('alert')).toHaveTextContent(/could not load stays/i);
    await user.click(screen.getByRole('button', { name: /retry/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/no stays found/i));
    expect(loadResults).toHaveBeenCalledTimes(2);
  });
  it('shows an empty state when no stays are returned', async () => {
    render(<SearchResults onAdd={vi.fn()} loadResults={async () => []} />);
    expect(await screen.findByRole('status')).toHaveTextContent(/no stays found/i);
  });
});
