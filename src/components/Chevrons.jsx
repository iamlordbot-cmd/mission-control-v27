import React from 'react';

export function Trend({ dir = 'up' }) {
  const up = dir === 'up';
  const color = up ? 'rgb(34 197 94)' : 'rgb(248 113 113)';
  const glyph = up ? '↑' : '↓';
  return (
    <span className="text-[12px] font-semibold" style={{ color }} aria-hidden>
      {glyph}
    </span>
  );
}
