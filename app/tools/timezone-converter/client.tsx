'use client';

import { useEffect, useState } from 'react';

const zones = [
  { name: '北京', id: 'Asia/Shanghai' },
  { name: '伦敦', id: 'Europe/London' },
  { name: '纽约', id: 'America/New_York' },
  { name: '洛杉矶', id: 'America/Los_Angeles' },
  { name: '东京', id: 'Asia/Tokyo' },
  { name: '悉尼', id: 'Australia/Sydney' },
  { name: 'UTC', id: 'UTC' },
  { name: '新加坡', id: 'Asia/Singapore' },
  { name: '新德里', id: 'Asia/Kolkata' },
  { name: '巴黎', id: 'Europe/Paris' },
];

const day = 86_400_000;
const formatters = new Map<string, Intl.DateTimeFormat>();

// Encode a city's wall clock in UTC fields so the browser's own zone never enters the calculation.
function wallTime(instant: number, zone: string) {
  let formatter = formatters.get(zone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit',
      day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', era: 'short',
    });
    formatters.set(zone, formatter);
  }
  const parts = Object.fromEntries(formatter.formatToParts(instant).map(p => [p.type, p.value]));
  const date = new Date(0);
  date.setUTCFullYear(parts.era === 'BC' ? 1 - Number(parts.year) : Number(parts.year),
    Number(parts.month) - 1, Number(parts.day));
  date.setUTCHours(Number(parts.hour), Number(parts.minute), Number(parts.second));
  return date.getTime();
}

// Sample both sides of a possible transition, then round-trip every candidate.
// A skipped clock time has no matches. A repeated hour has two, ordered by instant.
function resolveTime(wall: number, zone: string) {
  if (!Number.isFinite(wall)) return [];
  const offsets = new Set([wall - day, wall, wall + day].map(t => wallTime(t, zone) - t));
  return Array.from(offsets, offset => wall - offset)
    .filter(t => wallTime(t, zone) === wall)
    .sort((a, b) => a - b);
}

const pad = (n: number) => String(n).padStart(2, '0');

function difference(ms: number, utc = false) {
  const seconds = Math.abs(ms) / 1000;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor(seconds / 60) % 60;
  const s = seconds % 60;
  if (utc) return 'UTC' + (ms < 0 ? '−' : '+') + pad(h) + ':' + pad(m) + (s ? ':' + pad(s) : '');
  if (!ms) return '无时差';
  return ((ms > 0 ? '快 ' : '慢 ') + (h ? h + ' 小时 ' : '') + (m ? m + ' 分 ' : '') + (s ? s + ' 秒' : '')).trim();
}

type Selection = { zone: string; date: string; time: string; preferred?: number };
const initial: Selection = { zone: zones[0].id, date: '', time: '' };

function nowIn(zone: string): Selection {
  const preferred = Math.floor(Date.now() / 60_000) * 60_000;
  const iso = new Date(wallTime(preferred, zone)).toISOString();
  return { zone, date: iso.slice(0, 10), time: iso.slice(11, 16), preferred };
}

function TimeCard({ city, instant, source }: {
  city: typeof zones[number]; instant: number; source: number;
}) {
  const local = wallTime(instant, city.id);
  const date = new Date(local);
  const days = Math.floor(local / day) - Math.floor(source / day);
  const dateLabel = date.getUTCFullYear() + '/' + pad(date.getUTCMonth() + 1) + '/' + pad(date.getUTCDate());
  const clock = pad(date.getUTCHours()) + ':' + pad(date.getUTCMinutes());
  return (
    <li>
      <div><strong>{city.name}</strong><span>{difference(local - instant, true)}</span></div>
      <div>
        <b>{clock}{date.getUTCSeconds() ? ':' + pad(date.getUTCSeconds()) : ''}</b>
        <span className="tz-diff">{difference(local - source)}</span>
      </div>
      <div>
        <span>{dateLabel} 周{'日一二三四五六'[date.getUTCDay()]}</span>
        {days !== 0 && <span className="tz-day">{days < 0 ? '前一天' : '后一天'}</span>}
      </div>
    </li>
  );
}

export default function TimezoneConverter() {
  const [selection, setSelection] = useState(initial);
  useEffect(() => {
    // Keep the exported HTML stable. Read the user's clock only after hydration.
    const frame = requestAnimationFrame(() => {
      const current = nowIn(initial.zone);
      setSelection(previous => previous === initial ? current : previous);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const { zone, date, time, preferred } = selection;
  const source = zones.find(city => city.id === zone)!;
  const wall = date.length === 10 && time ? Date.parse(date + 'T' + time + 'Z') : NaN;
  const matches = resolveTime(wall, zone);
  const instant = preferred !== undefined && matches.includes(preferred) ? preferred : matches[0];

  function update(change: Partial<Selection>) {
    setSelection({ ...selection, preferred: undefined, ...change });
  }

  return (
    <div className="tz-ui">
      <div className="tz-fields">
        <label>源时区
          <select value={zone} onChange={e => update({ zone: e.target.value })}>
            {zones.map(city => (
              <option key={city.id} value={city.id}>
                {city.name} · {city.id === 'UTC' ? '协调世界时' : city.id}
              </option>
            ))}
          </select>
        </label>
        <label>日期
          <input type="date" min="0001-01-01" max="9999-12-31" value={date}
            onChange={e => update({ date: e.target.value })} />
        </label>
        <label>时间
          <input type="time" value={time} onChange={e => update({ time: e.target.value })} />
        </label>
        <button type="button" onClick={() => setSelection(nowIn(zone))}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" /><path d="M12 6v6l4 2" />
          </svg>
          此刻
        </button>
      </div>

      {matches.length > 1 && (
        <div className="tz-alert">
          <label>当地时钟回拨，这个时间出现了两次。请选择
            <select value={instant} onChange={e => update({ preferred: Number(e.target.value) })}>
              {matches.map((t, i) => (
                <option key={t} value={t}>{i === 0 ? '第一次' : '第二次'}（{difference(wall - t, true)}）</option>
              ))}
            </select>
          </label>
        </div>
      )}
      <div role="status">
        {instant === undefined ? (
          <div className="tz-alert">
            {Number.isFinite(wall)
              ? '当地时钟向前跳过了这段时间，请选择其他时间。'
              : '请填写完整的日期和时间，或点击“此刻”。'}
          </div>
        ) : (
          <div className="tz-summary">
            <strong>换算结果</strong>
            <span>时差相对于{source.name}（{difference(wall - instant, true)}）</span>
          </div>
        )}
      </div>
      {instant !== undefined && (
        <ul aria-label="各地时间与时差">
          {zones.filter(city => city.id !== zone).map(city => (
            <TimeCard key={city.id} city={city} instant={instant} source={wall} />
          ))}
        </ul>
      )}
      <style>{`
        .tz-ui { color: var(--text, #522c25); font-variant-numeric: tabular-nums; line-height: 1.45; }
        .tz-ui * { box-sizing: border-box; }
        .tz-ui .tz-fields { display: grid; grid-template-columns: 1.55fr 1.1fr .9fr auto; gap: 14px; align-items: end; }
        .tz-ui label { display: grid; min-width: 0; gap: 7px; font-size: 15px; font-weight: 700; }
        .tz-ui :is(input, select, button) {
          width: 100%; min-width: 0; height: 48px; border: 2px solid currentColor; border-radius: 12px;
          color: inherit; background: var(--bg, #fff9f2); padding: 0 12px; font: inherit; font-size: 16px; font-weight: 500;
        }
        .tz-ui :is(input, select, button):focus-visible { outline: 3px solid #217664; outline-offset: 3px; }
        .tz-ui :is(button, select) { cursor: pointer; }
        .tz-ui button {
          display: flex; align-items: center; justify-content: center; gap: 7px; font-weight: 800;
          background: var(--accent, #ffc000); box-shadow: 3px 3px 0 currentColor; padding: 0 17px;
        }
        .tz-ui button:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 currentColor; }
        .tz-ui .tz-alert { margin-top: 20px; padding: 14px; background: #ffefda; border-radius: 12px; }
        .tz-ui .tz-alert select { max-width: 310px; }
        .tz-ui .tz-summary, .tz-ui li > div { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; }
        .tz-ui .tz-summary { margin: 24px 0 12px; }
        .tz-ui strong { font-size: 17px; font-weight: 800; }
        .tz-ui span { color: #76534b; font-size: 14px; }
        .tz-ui ul { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; list-style: none; margin: 0; padding: 0; }
        .tz-ui li { margin: 0; padding: 13px 16px; border: 1.5px solid #ceb4a4; border-radius: 12px; background: var(--bg, #fff9f2); }
        .tz-ui li > div + div { margin-top: 5px; }
        .tz-ui b { font-size: 29px; font-weight: 800; line-height: 1.2; letter-spacing: -.025em; }
        .tz-ui .tz-diff, .tz-ui .tz-day { font-weight: 700; padding: 2px 7px; border-radius: 6px; font-size: 13px; color: #21584c; background: #d0f2df; }
        .tz-ui .tz-day { color: var(--text, #522c25); background: #ffdfbc; }
        @media (max-width: 850px) {
          .tz-ui .tz-fields { grid-template-columns: 1fr 1fr; }
          .tz-ui ul { grid-template-columns: repeat(2,minmax(0,1fr)); }
        }
        @media (max-width: 620px) {
          .tz-ui .tz-fields { grid-template-columns: minmax(0,1.2fr) minmax(0,1fr); gap: 12px 8px; }
          .tz-ui .tz-fields label:first-child, .tz-ui button { grid-column: 1 / -1; }
          .tz-ui input { padding-inline: 5px; }
          .tz-ui ul { grid-template-columns: minmax(0,1fr); gap: 8px; }
          .tz-ui li { padding: 11px 14px; }
          .tz-ui li > div + div { margin-top: 2px; }
        }
        @media (max-width: 385px) {
          .tz-ui .tz-fields { grid-template-columns: minmax(0,1fr); }
        }
      `}</style>
    </div>
  );
}
