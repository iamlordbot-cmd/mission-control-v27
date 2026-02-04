import React from 'react';

export function SemiGauge({
  value = 0,
  label = '0% (mock)',
  sublabel = 'per year (mock)',
  accent = 'var(--accent)',
  track = 'rgba(148,163,184,.18)',
  size = 160,
}) {
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  const stroke = 12;
  const w = 200;
  const h = 120;

  return (
    <div className="relative" style={{ width: size }}>
      <svg
        width={size}
        height={(size * h) / w}
        viewBox={`0 0 ${w} ${h}`}
        className="block"
        role="img"
        aria-label={label}
      >
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={track}
          strokeWidth={stroke}
          strokeLinecap="round"
          pathLength={100}
        />
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={accent}
          strokeWidth={stroke}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${pct} ${100 - pct}`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
        <div className="text-[20px] font-semibold leading-none">{label}</div>
        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
          {sublabel}
        </div>
      </div>
    </div>
  );
}
