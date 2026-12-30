'use client';

import { useRef, useState } from 'react';

const example = 'DE89370400440532013000';

// SWIFT IBAN Registry, release 103. BBAN fields use n = digits,
// a = letters and c = alphanumeric. Their widths also determine IBAN length.
const countries: Record<string, [string, string]> = {
  AD: ['安道尔', '4n 4n 12c'],
  AE: ['阿联酋', '3n 16n'],
  AL: ['阿尔巴尼亚', '8n 16c'],
  AT: ['奥地利', '5n 11n'],
  AZ: ['阿塞拜疆', '4a 20c'],
  BA: ['波黑', '3n 3n 8n 2n'],
  BE: ['比利时', '3n 7n 2n'],
  BG: ['保加利亚', '4a 4n 2n 8c'],
  BH: ['巴林', '4a 14c'],
  BI: ['布隆迪', '5n 5n 11n 2n'],
  BR: ['巴西', '8c 5n 10n 1c 1c'],
  BY: ['白俄罗斯', '4c 4n 16c'],
  CH: ['瑞士', '5n 12c'],
  CR: ['哥斯达黎加', '4n 14n'],
  CY: ['塞浦路斯', '3n 5n 16c'],
  CZ: ['捷克', '4n 6n 10n'],
  DE: ['德国', '8n 10n'],
  DJ: ['吉布提', '5n 5n 11n 2n'],
  DK: ['丹麦', '4n 9n 1n'],
  DO: ['多米尼加共和国', '4c 20n'],
  EE: ['爱沙尼亚', '2n 14n'],
  EG: ['埃及', '4n 4n 17n'],
  ES: ['西班牙', '4n 4n 1n 1n 10n'],
  FI: ['芬兰', '3n 11n'],
  FK: ['福克兰群岛', '2a 12n'],
  FO: ['法罗群岛', '4n 9n 1n'],
  FR: ['法国', '5n 5n 11c 2n'],
  GB: ['英国', '4a 6n 8n'],
  GE: ['格鲁吉亚', '2a 16n'],
  GI: ['直布罗陀', '4a 15c'],
  GL: ['格陵兰', '4n 9n 1n'],
  GR: ['希腊', '3n 4n 16c'],
  GT: ['危地马拉', '4c 20c'],
  HN: ['洪都拉斯', '4a 20n'],
  HR: ['克罗地亚', '7n 10n'],
  HU: ['匈牙利', '3n 4n 1n 15n 1n'],
  IE: ['爱尔兰', '4a 6n 8n'],
  IL: ['以色列', '3n 3n 13n'],
  IQ: ['伊拉克', '4a 3n 12n'],
  IS: ['冰岛', '4n 2n 6n 10n'],
  IT: ['意大利', '1a 5n 5n 12c'],
  JO: ['约旦', '4a 4n 18c'],
  KW: ['科威特', '4a 22c'],
  KZ: ['哈萨克斯坦', '3n 13c'],
  LB: ['黎巴嫩', '4n 20c'],
  LC: ['圣卢西亚', '4a 24c'],
  LI: ['列支敦士登', '5n 12c'],
  LT: ['立陶宛', '5n 11n'],
  LU: ['卢森堡', '3n 13c'],
  LV: ['拉脱维亚', '4a 13c'],
  LY: ['利比亚', '3n 3n 15n'],
  MC: ['摩纳哥', '5n 5n 11c 2n'],
  MD: ['摩尔多瓦', '2c 18c'],
  ME: ['黑山', '3n 13n 2n'],
  MK: ['北马其顿', '3n 10c 2n'],
  MN: ['蒙古', '4n 12n'],
  MR: ['毛里塔尼亚', '5n 5n 11n 2n'],
  MT: ['马耳他', '4a 5n 18c'],
  MU: ['毛里求斯', '4a 2n 2n 12n 3n 3a'],
  NI: ['尼加拉瓜', '4a 20n'],
  NL: ['荷兰', '4a 10n'],
  NO: ['挪威', '4n 6n 1n'],
  OM: ['阿曼', '3n 16c'],
  PK: ['巴基斯坦', '4a 16c'],
  PL: ['波兰', '8n 16n'],
  PS: ['巴勒斯坦', '4a 21c'],
  PT: ['葡萄牙', '4n 4n 11n 2n'],
  QA: ['卡塔尔', '4a 21c'],
  RO: ['罗马尼亚', '4a 16c'],
  RS: ['塞尔维亚', '3n 13n 2n'],
  RU: ['俄罗斯', '9n 5n 15c'],
  SA: ['沙特阿拉伯', '2n 18c'],
  SC: ['塞舌尔', '4a 2n 2n 16n 3a'],
  SD: ['苏丹', '2n 12n'],
  SE: ['瑞典', '3n 16n 1n'],
  SI: ['斯洛文尼亚', '5n 8n 2n'],
  SK: ['斯洛伐克', '4n 6n 10n'],
  SM: ['圣马力诺', '1a 5n 5n 12c'],
  SO: ['索马里', '4n 3n 12n'],
  ST: ['圣多美和普林西比', '4n 4n 11n 2n'],
  SV: ['萨尔瓦多', '4a 20n'],
  TL: ['东帝汶', '3n 14n 2n'],
  TN: ['突尼斯', '2n 3n 13n 2n'],
  TR: ['土耳其', '5n 1n 16c'],
  UA: ['乌克兰', '6n 19c'],
  VA: ['梵蒂冈', '3n 15n'],
  VG: ['英属维尔京群岛', '4a 16n'],
  XK: ['科索沃', '4n 10n 2n'],
  YE: ['也门', '4a 4n 18c'],
};

function mod97(iban: string) {
  // Move the header to the end, then consume one digit or two-digit letter
  // at a time so the intermediate number never exceeds JS integer precision.
  let remainder = 0;
  for (const char of iban.slice(4) + iban.slice(0, 4)) {
    const code = char.charCodeAt(0);
    const value = code >= 65 ? code - 55 : code - 48;
    remainder = (remainder * (value >= 10 ? 100 : 10) + value) % 97;
  }
  return remainder;
}

type Result = {
  message?: string;
  error?: string;
  country?: string;
  length?: number;
  digits?: string;
  groups?: string[];
  formatted?: string;
};

function checkIban(raw: string): Result {
  const compact = raw.replace(/\s/g, '');
  if (!compact) return { message: '输入后自动校验，支持带空格粘贴和小写字母。' };
  if (/[^a-zA-Z0-9]/.test(compact)) return { error: '仅可输入英文字母、数字和空格，请检查分隔符。' };

  const iban = compact.toUpperCase();
  if (!/^[A-Z]{1,2}$/.test(iban.slice(0, 2))) return { error: '开头两位应为国家或地区的字母代码。' };
  if (iban.length < 2) return { message: '请补全两位国家或地区代码。' };
  const code = iban.slice(0, 2);
  const country = countries[code];
  if (!country) return { error: `暂不支持 ${code}，请核对开头两位字母。` };
  const [name, pattern] = country;
  const digits = iban.slice(2, 4);
  const fields = pattern.split(' ');
  const length = fields.reduce((sum, field) => sum + parseInt(field, 10), 4);
  const summary = { country: `${name}（${code}）`, length, digits: /^\d{2}$/.test(digits) ? digits : undefined };
  if (/\D/.test(digits)) return { ...summary, error: '第 3、4 位是校验位，请输入两位数字。' };
  if (iban.length !== length) {
    return { ...summary, error: `${name}的 IBAN 应为 ${length} 位，当前为 ${iban.length} 位。` };
  }

  const groups: string[] = [];
  let start = 4;
  for (const field of fields) {
    const end = start + parseInt(field, 10);
    const part = iban.slice(start, end);
    const type = field.slice(-1);
    if ((type === 'n' && /\D/.test(part)) || (type === 'a' && /\d/.test(part))) {
      const position = end === start + 1 ? String(end) : `${start + 1} 至 ${end}`;
      return { ...summary, error: `BBAN 格式有误，IBAN 第 ${position} 位应为${type === 'n' ? '数字' : '字母'}。` };
    }
    groups.push(part);
    start = end;
  }

  const details = { ...summary, groups };
  if (Number(digits) < 2 || Number(digits) > 98 || mod97(iban) !== 1) {
    return { ...details, error: 'MOD-97 校验未通过，请对照银行原件核对整个号码。' };
  }
  return {
    ...details,
    formatted: iban.match(/.{1,4}/g)?.join(' '),
    message: '校验通过，格式、长度和 MOD-97 均正确。',
  };
}

export default function IbanChecker() {
  const [raw, setRaw] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const revision = useRef(0);
  const result = checkIban(raw);

  function update(value: string) {
    revision.current++;
    setCopyStatus('');
    setRaw(value);
  }

  async function copy() {
    if (!result.formatted) return;
    const current = ++revision.current;
    try {
      await navigator.clipboard.writeText(result.formatted);
      if (current === revision.current) setCopyStatus('已复制');
    } catch {
      if (current === revision.current) setCopyStatus('无法访问剪贴板，请选中格式化结果手动复制。');
    }
  }

  return (
    <div className="iban-ui">
      <style>{styles}</style>
      <div className="iban-heading">
        <label htmlFor="iban-value">IBAN 号码</label>
        {raw && <button type="button" className="iban-clear" onClick={() => {
          update('');
          input.current?.focus();
        }}>清空</button>}
      </div>
      <div className="iban-row">
        <input id="iban-value" ref={input} value={raw} onChange={event => update(event.target.value)}
          dir="ltr" spellCheck={false} autoComplete="off" autoCapitalize="characters" autoCorrect="off"
          placeholder="DE89 3704 0044 0532 0130 00" aria-describedby="iban-message"
          aria-invalid={Boolean(result.error)} />
        <button type="button" className="iban-example" onClick={() => update(example)}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="4" width="14" height="17" rx="2" />
            <rect x="9" y="2" width="6" height="4" rx="1" fill="var(--accent, #ffc000)" />
            <path d="M9 11h6M9 15h4" />
          </svg>
          填入示例
        </button>
      </div>
      <div id="iban-message" role="status" className={result.error ? 'iban-error' : result.formatted ? 'iban-ok' : ''}>
        <span aria-hidden="true">{result.error ? '!' : result.formatted ? '✓' : 'i'}</span>
        {result.error || result.message}
      </div>
      <dl>
        <div><dt>国家或地区</dt><dd>{result.country ?? '—'}</dd></div>
        <div><dt>标准长度</dt><dd>{result.length ? result.length + ' 位' : '—'}</dd></div>
        <div><dt>校验位</dt><dd>{result.digits ?? '—'}</dd></div>
        <div><dt>BBAN 分段</dt><dd dir="ltr">{result.groups?.join(' ') ?? '—'}</dd></div>
      </dl>
      {result.formatted && (
        <div className="iban-output">
          <strong>格式化结果</strong>
          <div className="iban-row">
            <code dir="ltr" translate="no">{result.formatted}</code>
            <button type="button" onClick={copy}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none"
                stroke="currentColor" strokeWidth="2">
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
              </svg>
              {copyStatus === '已复制' ? copyStatus : '复制结果'}
            </button>
          </div>
          <div role="status" className="iban-error">{copyStatus !== '已复制' && copyStatus}</div>
        </div>
      )}
    </div>
  );
}

const styles = `
  .iban-ui { color: var(--text, #522c25); font-size: 16px; line-height: 1.5; }
  .iban-ui .iban-heading, .iban-ui .iban-row, .iban-ui #iban-message, .iban-ui button {
    display: flex; align-items: center; gap: 8px;
  }
  .iban-ui .iban-heading { justify-content: space-between; margin: 0 0 12px; font-weight: 700; }
  .iban-ui .iban-row { gap: 14px; }
  .iban-ui :focus-visible { outline: 3px solid #347389; outline-offset: 3px; }
  .iban-ui input, .iban-ui button {
    box-sizing: border-box; color: inherit; font: inherit; border: 2px solid; border-radius: 12px;
    padding: 10px 18px; min-height: 52px; background: var(--bg, #fff9f2);
  }
  .iban-ui input, .iban-ui code { flex: 1; min-width: 0; font: 700 clamp(16px, 2.2vw, 22px)/1.5 var(--mono, monospace); }
  .iban-ui input::placeholder { color: #916e62; font-weight: 400; opacity: 1; }
  .iban-ui button {
    justify-content: center; cursor: pointer; font-weight: 700;
    background: #ffd6ce; min-width: 132px;
  }
  .iban-ui .iban-example { background: var(--accent, #ffc000); box-shadow: var(--hard-sm, 3px 3px 0 #522c25); }
  .iban-ui button:hover { filter: brightness(1.05); }
  .iban-ui button:active { transform: translate(1px, 1px); box-shadow: none; }
  .iban-ui button.iban-clear {
    min-height: 44px; margin: -10px 0; min-width: 44px; padding: 0; font-size: 14px;
    border: 0; background: none; text-decoration: underline; text-underline-offset: 3px;
  }
  .iban-ui #iban-message { margin: 14px 0 20px; color: #805747; font-size: 14px; }
  .iban-ui #iban-message span {
    flex: none; border: 1.5px solid; border-radius: 50%; display: grid; place-items: center;
    width: 18px; height: 18px; font: bold 13px/1 sans-serif;
  }
  .iban-ui #iban-message.iban-ok { color: #126344; font-weight: 700; }
  .iban-ui #iban-message.iban-error, .iban-ui .iban-error { color: #a2261c; font-size: 14px; }
  .iban-ui dl { display: grid; grid-template-columns: 1.5fr 1fr 1fr 3fr; gap: 14px;
    margin: 0; padding-top: 18px; border-top: 1px dashed var(--border-strong, #c08a5f); }
  .iban-ui dt { font-size: 14px; color: #805747; }
  .iban-ui dd { margin: 4px 0 0; font-weight: 700; overflow-wrap: anywhere; }
  .iban-ui dd[dir=ltr] { font-family: var(--mono, monospace); word-spacing: 0.2em; }
  .iban-ui .iban-output { margin-top: 22px; }
  .iban-ui .iban-output .iban-row { margin: 10px 0; }
  .iban-ui code { border: 0; padding: 0; background: transparent; color: inherit; white-space: normal;
    overflow-wrap: anywhere; user-select: all; -webkit-user-select: all; }
  @media (max-width: 720px) {
    .iban-ui dl { grid-template-columns: 1.5fr 1fr 1fr; gap: 12px 4px; }
    .iban-ui dl > div:last-child { grid-column: 1 / -1; }
  }
  @media (max-width: 540px) {
    .iban-ui .iban-row { flex-direction: column; align-items: stretch; gap: 10px; }
    .iban-ui input { padding: 10px; width: 100%; }
    .iban-ui button { min-height: 46px; padding: 8px; }
  }
`;
