import React from 'react';
import { SemiGauge } from './components/SemiGauge.jsx';
import { Card } from './components/Card.jsx';
import { Trend } from './components/Chevrons.jsx';

const ACCENT = '#3b82f6'; // V27 BLUE

function Pill({ tone = 'ok', label }) {
  const map = {
    ok: { bg: 'rgba(34,197,94,.14)', fg: 'rgb(34 197 94)', br: 'rgba(34,197,94,.26)' },
    warn: { bg: 'rgba(249,115,22,.14)', fg: 'rgb(249 115 22)', br: 'rgba(249,115,22,.26)' },
    bad: { bg: 'rgba(248,113,113,.14)', fg: 'rgb(248 113 113)', br: 'rgba(248,113,113,.26)' },
  }[tone];

  return (
    <span
      className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold"
      style={{ background: map.bg, color: map.fg, borderColor: map.br }}
    >
      {label}
    </span>
  );
}

function MiniStat({ label, value, trend }) {
  return (
    <div className="rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.18)' }}>
      <div className="flex items-center justify-between">
        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
          {label}
        </div>
        {trend ? <Trend dir={trend} /> : null}
      </div>
      <div className="mt-1 text-[15px] font-semibold">{value}</div>
    </div>
  );
}

function Warning({ title, reason, action }) {
  return (
    <div className="rounded-lg border p-3" style={{ borderColor: 'rgba(249,115,22,.25)', background: 'rgba(249,115,22,.08)' }}>
      <div className="text-[12px] font-semibold">{title}</div>
      <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>
        <span className="font-semibold">Reason:</span> {reason}
      </div>
      <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>
        <span className="font-semibold">Action:</span> {action}
      </div>
    </div>
  );
}

export default function App() {
  const [light, setLight] = React.useState(false);

  React.useEffect(() => {
    const html = document.documentElement;
    if (light) html.classList.add('light');
    else html.classList.remove('light');
    html.style.setProperty('--accent', ACCENT);
  }, [light]);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-5">
        <header className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[12px] font-semibold tracking-wide uppercase" style={{ color: 'var(--muted)' }}>
              Mission Control V27 (mock)
            </div>
            <h1 className="mt-1 text-[20px] font-semibold">DEXTools-style Dashboard (static)</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Pill tone="ok" label="Fast load / no animations" />
              <Pill tone="warn" label="All data is (mock)" />
            </div>
          </div>

          <button
            type="button"
            className="rounded-lg border px-3 py-2 text-[12px] font-semibold"
            style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.12)' }}
            onClick={() => setLight((v) => !v)}
          >
            {light ? 'Dark' : 'Light'} mode
          </button>
        </header>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {/* 1. Skills */}
          <Card
            title="Skills"
            subtitle="Installed / total (mock)"
            gradient="blue"
            right={<SemiGauge value={74} label="74% (mock)" sublabel="installed" accent={ACCENT} />}
          >
            <div className="grid grid-cols-2 gap-2">
              <MiniStat label="Installed" value="23159 (mock)" trend="up" />
              <MiniStat label="Pending" value="482.6K (mock)" trend="down" />
            </div>
            <div className="mt-3 space-y-2">
              {[
                ['Tailwind UI tokens', 'OK (mock)'],
                ['SVG gauges', 'OK (mock)'],
                ['Mobile layout', 'OK (mock)'],
                ['No animations', 'Enforced (mock)'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                  <div className="text-[12px]">{k}</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* 2. Connexions */}
          <Card title="Connexions" subtitle="Live connectivity checks (mock)" gradient="plain">
            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                <div>
                  <div className="text-[12px] font-semibold">Gateway</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>Connected — 22.32K msgs/hr (mock)</div>
                </div>
                <Pill tone="ok" label="GREEN" />
              </div>
              <div className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                <div>
                  <div className="text-[12px] font-semibold">Browser Relay</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>Degraded — reconnect suggested (mock)</div>
                </div>
                <Pill tone="warn" label="ORANGE" />
              </div>
              <div className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                <div>
                  <div className="text-[12px] font-semibold">Node</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>Offline — last seen 8.77% per year uptime (mock)</div>
                </div>
                <Pill tone="bad" label="RED" />
              </div>
            </div>
            <div className="mt-3">
              <Warning
                title="Connexions warning (mock)"
                reason="Node heartbeat missed 3 cycles (mock)."
                action="Open the node, verify network, then re-pair if needed (mock)."
              />
            </div>
          </Card>

          {/* 3. Gaps */}
          <Card title="Gaps" subtitle="Severity triage (mock)" gradient="violet">
            <div className="grid grid-cols-1 gap-2">
              <div className="rounded-lg border p-3" style={{ borderColor: 'var(--border)', background: 'linear-gradient(135deg, rgba(30,58,138,.16), rgba(2,6,23,.16))' }}>
                <div className="flex items-center justify-between">
                  <div className="text-[12px] font-semibold">Low (mock)</div>
                  <Pill tone="ok" label="BLUE" />
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>Docs drift — minor mismatch in labels (mock).</div>
              </div>
              <div className="rounded-lg border p-3" style={{ borderColor: 'var(--border)', background: 'linear-gradient(135deg, rgba(249,115,22,.16), rgba(2,6,23,.14))' }}>
                <div className="flex items-center justify-between">
                  <div className="text-[12px] font-semibold">High (mock)</div>
                  <Pill tone="warn" label="ORANGE" />
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>Queue growing — investigate jobs backlog (mock).</div>
              </div>
              <div className="rounded-lg border p-3" style={{ borderColor: 'var(--border)', background: 'linear-gradient(135deg, rgba(248,113,113,.18), rgba(2,6,23,.14))' }}>
                <div className="flex items-center justify-between">
                  <div className="text-[12px] font-semibold">Critical (mock)</div>
                  <Pill tone="bad" label="RED" />
                </div>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>API key rotation overdue (mock).</div>
              </div>
            </div>
            <div className="mt-3">
              <Warning
                title="Critical gap (mock)"
                reason="Credential age exceeded policy threshold (mock)."
                action="Rotate key, re-deploy secrets, then confirm auth tests (mock)."
              />
            </div>
          </Card>

          {/* 4. Projets */}
          <Card
            title="Projets"
            subtitle="Delivery progress (mock)"
            gradient="blue"
            right={<SemiGauge value={61} label="61% (mock)" sublabel="progress" accent={ACCENT} />}
          >
            <div className="space-y-2">
              {[{
                name: 'mission-control-ui',
                pct: '61% (mock)',
                eta: 'ETA 2d (mock)',
              }, {
                name: 'node-fleet',
                pct: '18% (mock)',
                eta: 'ETA 2w (mock)',
              }, {
                name: 'alerts-pack',
                pct: '92% (mock)',
                eta: 'ETA today (mock)',
              }].map((p) => (
                <div key={p.name} className="rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                  <div className="flex items-center justify-between">
                    <div className="text-[12px] font-semibold">{p.name}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{p.eta}</div>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{p.pct}</div>
                    <Trend dir="up" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 5. Sub-agents */}
          <Card title="Sub-agents" subtitle="Fleet snapshot (mock)" gradient="plain">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[34px] font-semibold leading-none">12 (mock)</div>
                <div className="text-[11px] mt-1" style={{ color: 'var(--muted)' }}>active workers</div>
              </div>
              <div className="text-right">
                <div className="text-[12px] font-semibold" style={{ color: ACCENT }}>+3 (mock)</div>
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>since last hour</div>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {[
                ['build-bot', 'running (mock)', 'ok'],
                ['deploy-bot', 'idle (mock)', 'warn'],
                ['audit-bot', 'blocked (mock)', 'bad'],
              ].map(([name, st, tone]) => (
                <div key={name} className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                  <div>
                    <div className="text-[12px] font-semibold">{name}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{st}</div>
                  </div>
                  <Pill tone={tone} label={(tone + '').toUpperCase()} />
                </div>
              ))}
            </div>
            <div className="mt-3">
              <Warning
                title="Sub-agent blocked (mock)"
                reason="Missing permission to access a repo (mock)."
                action="Grant token scope or switch to read-only mode (mock)."
              />
            </div>
          </Card>

          {/* 6. Santé */}
          <Card title="Santé" subtitle="CPU / RAM / Disk (mock)" gradient="violet">
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                <div>
                  <div className="text-[12px] font-semibold">CPU</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>0% (mock)</div>
                </div>
                <SemiGauge value={0} label="0% (mock)" sublabel="usage" accent={ACCENT} size={130} />
              </div>
              <div className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                <div>
                  <div className="text-[12px] font-semibold">RAM</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>1.76% (mock)</div>
                </div>
                <SemiGauge value={1.76} label="1.76% (mock)" sublabel="usage" accent={ACCENT} size={130} />
              </div>
              <div className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                <div>
                  <div className="text-[12px] font-semibold">Disk</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>8.77% (mock)</div>
                </div>
                <SemiGauge value={8.77} label="8.77% (mock)" sublabel="usage" accent={ACCENT} size={130} />
              </div>
            </div>
          </Card>

          {/* 7. Crons */}
          <Card title="Crons" subtitle="Next runs (mock)" gradient="plain">
            <div className="space-y-2">
              {[
                ['indexer:sync', 'in 3m (mock)', '↑'],
                ['alerts:dispatch', 'in 12m (mock)', '↓'],
                ['reports:rollup', 'in 1h (mock)', '↑'],
                ['cleanup:temp', 'in 6h (mock)', '↓'],
              ].map(([job, next, arrow]) => (
                <div key={job} className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                  <div>
                    <div className="text-[12px] font-semibold">{job}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>next: {next}</div>
                  </div>
                  <div className="text-[12px]" style={{ color: arrow === '↑' ? 'rgb(34 197 94)' : 'rgb(248 113 113)' }}>{arrow}</div>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <Warning
                title="Cron drift (mock)"
                reason="Scheduler clock skew detected (mock)."
                action="NTP sync the host and re-check upcoming schedules (mock)."
              />
            </div>
          </Card>

          {/* 8. Activité */}
          <Card title="Activité" subtitle="Events stream (mock)" gradient="orange">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[34px] font-semibold leading-none">1,284 (mock)</div>
                <div className="text-[11px] mt-1" style={{ color: 'var(--muted)' }}>events today</div>
              </div>
              <div className="text-right">
                <div className="text-[12px] font-semibold" style={{ color: ACCENT }}>+22.32K (mock)</div>
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>rolling 24h</div>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {[
                ['Deploy', 'mission-control-ui built successfully (mock)'],
                ['Node', 'heartbeat missed (mock)'],
                ['Security', 'rotation reminder emitted (mock)'],
                ['Cron', 'reports:rollup completed (mock)'],
              ].map(([t, msg], idx) => (
                <div key={idx} className="rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border)', background: 'rgba(2,6,23,.10)' }}>
                  <div className="flex items-center justify-between">
                    <div className="text-[12px] font-semibold">{t}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>just now (mock)</div>
                  </div>
                  <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>{msg}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <footer className="mt-6 text-[11px]" style={{ color: 'var(--muted)' }}>
          Built with React + Vite + Tailwind. Static UI only — no transitions/animations. All values are (mock).
        </footer>
      </div>
    </div>
  );
}
