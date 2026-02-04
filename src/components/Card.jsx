import React from 'react';

export function Card({ title, subtitle, right, children, gradient = 'plain' }) {
  const base = {
    plain: {
      background: 'linear-gradient(180deg, rgba(15,22,35,.92), rgba(11,16,26,.92))',
    },
    blue: {
      background:
        'linear-gradient(135deg, rgba(30,58,138,.26), rgba(15,22,35,.90) 60%, rgba(11,16,26,.92))',
    },
    violet: {
      background:
        'linear-gradient(135deg, rgba(88,28,135,.24), rgba(15,22,35,.90) 60%, rgba(11,16,26,.92))',
    },
    orange: {
      background:
        'linear-gradient(135deg, rgba(194,65,12,.26), rgba(15,22,35,.90) 60%, rgba(11,16,26,.92))',
    },
    red: {
      background:
        'linear-gradient(135deg, rgba(220,38,38,.22), rgba(15,22,35,.90) 60%, rgba(11,16,26,.92))',
    },
  }[gradient];

  return (
    <section
      className="rounded-xl border p-4"
      style={{ borderColor: 'var(--border)', ...base }}
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[13px] font-semibold tracking-wide uppercase">
            {title}
          </h2>
          {subtitle ? (
            <div className="text-[11px] mt-1" style={{ color: 'var(--muted)' }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </header>
      <div className="mt-4">{children}</div>
    </section>
  );
}
