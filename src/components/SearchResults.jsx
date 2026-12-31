import React, { useEffect, useState } from 'react';

const stays = [
  { id: 'stay-1', name: 'Palm Grove Hotel', city: 'Goa', price: 3200 },
  { id: 'stay-2', name: 'Blue Horizon Resort', city: 'Kochi', price: 4500 }
];

export function SearchResults({ onAdd, loadResults }) {
  const [state, setState] = useState({ status: 'loading', results: [] });
  async function load() {
    setState({ status: 'loading', results: [] });
    try {
      const results = await loadResults();
      setState({ status: 'success', results });
    } catch {
      setState({ status: 'error', results: [] });
    }
  }
  useEffect(() => { load(); }, []); // loadResults is stable in the demo app and tests.

  if (state.status === 'loading') return <p role="status">Loading stays…</p>;
  if (state.status === 'error') return <div className="panel"><p role="alert">We could not load stays.</p><button className="button secondary" onClick={load}>Retry</button></div>;
  if (state.results.length === 0) return <p role="status">No stays found. Try another destination.</p>;
  return <div className="stay-grid">{state.results.map((stay) => <article className="stay-card" key={stay.id}><h3>{stay.name}</h3><p>{stay.city} · ₹{stay.price.toLocaleString('en-IN')} / night</p><button className="button" onClick={() => onAdd(stay)}>Add to cart</button></article>)}</div>;
}

export { stays };
