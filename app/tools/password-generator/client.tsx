'use client';

import { useEffect, useRef, useState } from 'react';

const charsets = [
  { label: '大写字母', sample: 'A-Z', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { label: '小写字母', sample: 'a-z', chars: 'abcdefghijklmnopqrstuvwxyz' },
  { label: '数字', sample: '0-9', chars: '0123456789' },
  { label: '符号', sample: '!@#', chars: '!@#$%^&*()-_=+[]{};:,.?/~' },
];
const minLength = 8;
const maxLength = 64;
const defaults = { length: 20, groups: charsets.map(({ chars }) => chars), count: 1 };

type Options = typeof defaults;

function generate({ length, groups, count }: Options) {
  const alphabet = groups.join('');
  // Discard the incomplete range so each character is equally likely.
  const limit = 256 - (256 % alphabet.length);
  const bytes = new Uint8Array(128);
  let offset = bytes.length;
  return Array.from({ length: count }, () => {
    // Retry the whole string to sample uniformly among valid passwords.
    for (;;) {
      let password = '';
      while (password.length < length) {
        if (offset === bytes.length) {
          crypto.getRandomValues(bytes);
          offset = 0;
        }
        const byte = bytes[offset++];
        if (byte < limit) password += alphabet[byte % alphabet.length];
      }
      if (groups.every(group => [...password].some(char => group.includes(char)))) {
        return password;
      }
    }
  });
}

function strength({ length, groups }: Options) {
  // Inclusion-exclusion removes combinations that omit a selected group.
  function combinations(index: number, size: number): number {
    if (index === groups.length) return size ** length;
    return combinations(index + 1, size + groups[index].length) - combinations(index + 1, size);
  }
  const bits = Math.log2(combinations(0, 0));
  if (bits < 50) return { level: 1, label: '弱', color: '#de5656' };
  if (bits < 75) return { level: 2, label: '一般', color: '#e98d36' };
  if (bits < 110) return { level: 3, label: '强', color: '#62ae74' };
  return { level: 4, label: '很强', color: '#279772' };
}

function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {done ? <path d="m4 12 5 5L20 6" /> : <>
        <rect x="8" y="8" width="13" height="13" rx="2" />
        <path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2" />
      </>}
    </svg>
  );
}

export default function PasswordGenerator() {
  const [options, setOptions] = useState(defaults);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);
  const [error, setError] = useState('');
  const action = useRef(0);
  const { length, groups, count } = options;
  const rating = strength(options);

  function refresh(next: Options) {
    action.current++;
    setCopied(null);
    setOptions(next);
    try {
      setPasswords(generate(next));
      setError('');
    } catch {
      setPasswords([]);
      setError('浏览器无法提供安全随机数，请换用支持 Web Crypto 的浏览器。');
    }
  }

  // Never embed a password in the static HTML.
  useEffect(() => { refresh(defaults); }, []);

  async function copy(index: number) {
    const currentAction = ++action.current;
    setCopied(null);
    try {
      await navigator.clipboard.writeText(index === -1 ? passwords.join('\n') : passwords[index]);
      if (action.current !== currentAction) return;
      setError('');
      setCopied(index);
      window.setTimeout(() => {
        if (action.current === currentAction) setCopied(null);
      }, 2000);
    } catch {
      if (action.current === currentAction) setError('无法访问剪贴板，请选中密码后手动复制。');
    }
  }

  return (
    <div className="pw-ui">
      <style>{styles}</style>
      <div className="pw-heading">
        <strong>{count === 1 ? '随机密码' : '随机密码 × 5'}</strong>
        <div className="pw-rating">
          强度估算
          <span aria-hidden="true">{[1, 2, 3, 4].map(level => (
            <i key={level} style={{ background: level <= rating.level ? rating.color : '#e8ded6' }} />
          ))}</span>
          <b>{rating.label}</b>
        </div>
      </div>
      <div className="pw-results">
        {!passwords.length && <div className="pw-result">{error ? '暂无密码' : '正在生成…'}</div>}
        {passwords.map((password, index) => (
          <div key={index} className="pw-result">
            <code dir="ltr" translate="no">{password}</code>
            <button type="button" className="pw-copy" onClick={() => copy(index)}
              aria-label={copied === index ? '已复制' : count === 1 ? '复制密码' : `复制第 ${index + 1} 个密码`}>
              <CopyIcon done={copied === index} />
              {copied === index ? '已复制' : '复制'}
            </button>
          </div>
        ))}
      </div>
      {passwords.length > 1 && <button type="button" className="pw-copy-all" onClick={() => copy(-1)}>
        <CopyIcon done={copied === -1} />{copied === -1 ? '已全部复制' : '全部复制'}
      </button>}
      <div role="status" className="pw-message">{error}</div>
      <div className="pw-length">
        <label htmlFor="pw-length">密码长度</label>
        <output htmlFor="pw-length">{length} 位</output>
        <input id="pw-length" type="range" min={minLength} max={maxLength} value={length}
          onChange={event => refresh({ ...options, length: event.target.valueAsNumber })} />
        <div className="pw-adjust">
          <button type="button" aria-label="减少一位" disabled={length <= minLength}
            onClick={() => refresh({ ...options, length: length - 1 })}>−</button>
          <button type="button" aria-label="增加一位" disabled={length >= maxLength}
            onClick={() => refresh({ ...options, length: length + 1 })}>+</button>
        </div>
      </div>
      <div className="pw-heading">
        <strong id="pw-types">字符类型</strong><small>至少选择一种</small>
      </div>
      <div className="pw-types" role="group" aria-labelledby="pw-types">
        {charsets.map(({ chars, label, sample }) => {
          const checked = groups.includes(chars);
          return (
            <label key={chars} className={checked ? 'pw-checked' : ''}>
              <input type="checkbox" checked={checked} disabled={checked && groups.length === 1}
                onChange={() => refresh({ ...options, groups: checked
                  ? groups.filter(group => group !== chars) : [...groups, chars] })} />
              {label}<span>{sample}</span>
            </label>
          );
        })}
      </div>
      <div className="pw-actions">
        <button type="button" onClick={() => refresh({ ...options, count: 1 })}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11a9 9 0 1 0-2 7M21 4v7h-7" />
          </svg>
          重新生成
        </button>
        <button type="button" onClick={() => refresh({ ...options, count: 5 })}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5" />
          </svg>
          批量生成 5 个
        </button>
      </div>
    </div>
  );
}

const styles = `
  .pw-ui { color: var(--text, #522c25); line-height: 1.45; font-size: 16px; }
  .pw-ui button, .pw-ui label, .pw-ui input { cursor: pointer; }
  .pw-ui button {
    display: flex; align-items: center; justify-content: center; gap: 7px;
    background: white; color: inherit; font: inherit; font-weight: 700;
    min-height: 44px; padding: 8px 14px; border: 2px solid; border-radius: 12px;
  }
  .pw-ui button:disabled { opacity: .45; cursor: default; }
  .pw-ui button:hover:not(:disabled) { background: var(--surface-warm, #ffedd8); }
  .pw-ui button:active:not(:disabled) { transform: translate(1px, 1px); box-shadow: none; }
  .pw-ui :focus-visible { outline: 3px solid #347389; outline-offset: 3px; }
  .pw-ui .pw-heading, .pw-ui .pw-rating, .pw-ui .pw-result, .pw-ui .pw-length,
  .pw-ui .pw-adjust, .pw-ui .pw-types label { display: flex; align-items: center; gap: 8px; }
  .pw-ui .pw-heading { justify-content: space-between; flex-wrap: wrap; margin-bottom: 12px; }
  .pw-ui .pw-rating, .pw-ui small { font-size: 14px; }
  .pw-ui .pw-rating span { display: flex; gap: 4px; }
  .pw-ui .pw-rating i { width: 21px; height: 8px; border-radius: 3px; }
  .pw-ui .pw-rating b { min-width: 2em; text-align: end; }
  .pw-ui .pw-results { border: 2px solid; border-radius: 12px; background: var(--bg, #fff9f2); }
  .pw-ui .pw-result { min-height: 80px; padding: 12px 14px 12px 20px; gap: 16px; }
  .pw-ui .pw-result + .pw-result { border-top: 1px dashed var(--border-strong, #c08a5f); }
  .pw-ui .pw-result code {
    flex: 1; min-width: 0; white-space: normal; overflow-wrap: anywhere; word-break: break-all;
    color: inherit; font: 700 clamp(18px, 3vw, 28px)/1.45 var(--mono, monospace);
    font-variant-ligatures: none; background: none; padding: 0; border: 0;
    user-select: all; -webkit-user-select: all;
  }
  .pw-ui .pw-copy { min-width: 108px; background: #ffd6ce; }
  .pw-ui .pw-copy-all { margin: 8px 0 0 auto; border: none; text-decoration: underline; text-underline-offset: 3px; }
  .pw-ui .pw-message:not(:empty) { margin-top: 10px; color: #a2261c; font-size: 14px; }
  .pw-ui .pw-length { margin: 22px 0; gap: 14px; font-weight: 700; }
  .pw-ui output { min-width: 60px; text-align: center; background: #ffe3db; border-radius: 8px; padding: 3px 6px; }
  .pw-ui input[type=range] { flex: 1; margin: 0; min-width: 0; height: 44px; accent-color: var(--text, #522c25); }
  .pw-ui .pw-adjust button { width: 44px; font-size: 22px; line-height: 1; padding: 0; }
  .pw-ui .pw-types, .pw-ui .pw-actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .pw-ui .pw-types label {
    min-height: 50px; justify-content: center; padding: 6px; border-radius: 12px;
    border: 2px solid var(--border, #e8c9ae); font-weight: 600;
  }
  .pw-ui label.pw-checked { background: #fff0eb; border-color: currentColor; }
  .pw-ui .pw-types input { width: 18px; height: 18px; margin: 0; accent-color: var(--text, #522c25); }
  .pw-ui .pw-types span { font: 14px var(--mono, monospace); color: #845647; }
  .pw-ui .pw-actions { margin-top: 24px; grid-template-columns: 1fr 1fr; gap: 16px; }
  .pw-ui .pw-actions button { min-height: 52px; box-shadow: var(--hard-sm, 3px 3px 0 #522c25); }
  .pw-ui .pw-actions button:first-child { background: var(--accent, #ffc000); }
  .pw-ui .pw-actions button:first-child:hover { background: #ffcf3d; }
  @media (max-width: 780px) {
    .pw-ui .pw-types { grid-template-columns: 1fr 1fr; gap: 8px; }
  }
  @media (max-width: 550px) {
    .pw-ui .pw-rating, .pw-ui small { font-size: 13px; }
    .pw-ui .pw-rating i { width: 13px; }
    .pw-ui .pw-result { padding: 10px; gap: 10px; }
    .pw-ui .pw-copy { font-size: 14px; padding: 6px; min-width: 82px; gap: 4px; }
    .pw-ui .pw-length { flex-wrap: wrap; margin: 16px 0; gap: 4px 10px; }
    .pw-ui .pw-adjust { margin-left: auto; }
    .pw-ui input[type=range] { order: 1; flex-basis: 100%; }
    .pw-ui .pw-actions { gap: 10px; margin-top: 16px; grid-template-columns: 1fr 1.2fr; }
    .pw-ui .pw-actions button, .pw-ui .pw-types label { padding: 5px; font-size: 14px; gap: 5px; }
  }
  @media (max-width: 395px) {
.pw-ui .pw-result code { font-size: 16px; }
    .pw-ui .pw-types span, .pw-ui .pw-actions svg { display: none; }
  }
`;
