import { useState } from 'react';

// A keyboard focus remains meaningful when the pointer leaves the diagram.
// Never infer an edge. Highlight only the links already on screen.
export function useConnections(edges: readonly { from: string; to: string }[]) {
  const [hover, setHover] = useState('');
  const [focus, setFocus] = useState('');
  const active = hover || focus;
  return {
    connects: (a: string, b: string) => a === active || b === active,
    nodeProps: (id: string) => ({
      onMouseEnter: () => setHover(id),
      onMouseLeave: () => setHover(''),
      onFocus: () => { setHover(''); setFocus(id); },
      onBlur: () => setFocus(''),
      'data-neighbor': !!active && edges.some(({ from, to }) =>
        (from === active && to === id) || (to === active && from === id)) || undefined,
    }),
  };
}
