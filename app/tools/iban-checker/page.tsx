import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { SITE_URL } from '@/lib/articles';
import { toolPageLd } from '@/lib/structured-data';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import IbanChecker from './client';

const canonical = `${SITE_URL}/tools/iban-checker`;

export const metadata = {
  title: 'IBAN校验器｜国际银行账号格式、长度与 MOD-97 校验',
  description: '输入国际银行账号，实时进行 IBAN校验。检查国家代码、标准长度、BBAN 格式和 MOD-97 余数，复制分组后的号码。',
  alternates: { canonical },
} satisfies Metadata;

const webPageLd = toolPageLd('IBAN 校验器', metadata);

export default function IbanCheckerPage() {
  return (
    <>
      <JsonLd data={webPageLd} />
      <SiteHeader />
      <main className="tool-page">
        <nav className="tool-trail" aria-label="面包屑导航">
          <a href="/">首页</a><span aria-hidden="true">/</span><a href="/tools/">出海工具箱</a>
        </nav>
        <header className="tool-title">
          <div className="tool-mark" style={{ backgroundColor: '#ffe397' }}>
            <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" stroke="currentColor"
              strokeWidth="2.6" fill="none" strokeLinejoin="round" strokeLinecap="round">
              <path fill="#fffdf4" d="M10 24h40v24H10Z" />
              <path d="M17 25v22m9-22v22m9-22v22m9-22v22" strokeWidth="4" />
              <path fill="#ffb24d" d="M6 22 30 8l24 14Z" /><path fill="#fffdf4" d="M6 48h48v6H6Z" />
              <circle cx="48" cy="45" r="12" fill="#7ed6a8" /><path d="m42 45 4 4 8-9" />
            </svg>
          </div>
          <h1>IBAN 校验器</h1>
          <p>实时核对国际银行账号的长度、格式和校验位。</p>
        </header>
        <section className="tool-panel" aria-label="IBAN 校验器">
          <IbanChecker />
        </section>
        <p className="tool-local">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#a7e4bc" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2 3.5 5.5v6Q4 18 12 22q8-4 8.5-10.5v-6Z" /><path d="m8 12 3 3 5-6" />
          </svg>
          账号仅在本地校验，不上传。
        </p>
        <article className="tool-guide">
          <h2>使用说明</h2>
          <p>IBAN 是国际银行账号。开头的两个字母标明国家或地区，接下来两位数字用于校验，其余部分称为 BBAN，结构由当地的账号规则决定。</p>
          <ol>
            <li>粘贴完整 IBAN，保留开头的字母和所有前导零。工具会忽略空格并将英文字母转为大写。</li>
            <li>对照国家或地区、标准长度和 BBAN 分段。出现错误时，回到银行提供的原始资料逐位核对。</li>
            <li>通过后点击“复制结果”，即可得到每四位一组的号码。若银行只接受连续字符，粘贴时需去掉空格。</li>
          </ol>
          <aside>
            <h3>使用示例</h3>
            <p>点击“填入示例”，德国测试号码 <code>DE89370400440532013000</code> 共 22 位。DE 代表德国，89 是校验位。BBAN 中的 37040044 是银行代码，0532013000 是账号。这个号码仅供演示，请勿汇款。</p>
          </aside>
          <h2>常见问题</h2>
          <details>
            <summary>校验通过能确认收款人吗？</summary>
            <p>不能。工具不连接银行，无法确认账户是否存在、是否可用或属于谁，也不检查各银行的内部校验规则。转账前请独立核实收款资料。</p>
          </details>
          <details>
            <summary>为什么长度正确，校验位仍然报错？</summary>
            <p>漏写一个数字再重复另一个数字，长度也可能不变。MOD-97 会把前四位移到末尾，将字母按 A = 10 到 Z = 35 替换为数字，再除以 97。有效号码的余数应为 1。</p>
          </details>
          <details>
            <summary>为什么 BBAN 分段和复制结果不一样？</summary>
            <p>BBAN 按当地字段宽度拆分，便于核对银行代码等信息。复制结果包含国家代码和校验位，按四个字符分组，方便阅读。</p>
          </details>
          <details>
            <summary>找不到对应的国家代码怎么办？</summary>
            <p>并非所有银行系统都使用 IBAN，工具也只能识别内置的格式。请向收款银行索取完整的跨境收款指引，避免自行拼接账号。</p>
          </details>
          <nav aria-label="更多工具">
            <a href="/tools/">← 全部工具</a>
            <a href="/tools/timezone-converter">时区转换器 →</a>
            <a href="/tools/password-generator">密码生成器 →</a>
          </nav>
        </article>
      </main>
      <SiteFooter />
      <style>{`
        .tool-page { max-width:1040px; margin:auto; padding:16px 20px 64px; color:var(--text,#522c25) }
        .tool-trail,.tool-local,.tool-guide nav { display:flex; align-items:center; gap:12px; font-size:15px }
        .tool-page a { color:inherit; font-weight:600; padding-block:9px }
        .tool-title { display:grid; grid-template-columns:auto 1fr; gap:4px 20px; margin:12px 0 26px; align-items:center }
        .tool-title h1 { font:800 clamp(30px,4vw,42px)/1.25 var(--sans,sans-serif); color:inherit; margin:0 }
        .tool-title p,.tool-guide aside p { margin:0 }
        .tool-mark { display:grid; place-items:center; grid-row:span 2; width:84px; height:84px; border:2px solid; border-radius:20px; box-shadow:var(--hard-sm,3px 3px 0 currentColor) }
        .tool-panel { background:var(--surface,#fffdf9); padding:28px; border:2px solid; border-radius:20px; box-shadow:var(--hard-lg,5px 5px 0 currentColor) }
        .tool-local { justify-content:center; gap:8px; margin:22px 0 32px }
        .tool-local svg { flex:none }
        .tool-guide { max-width:800px; margin:auto; border-top:2px dashed var(--border,#e8c9ae); overflow-wrap:anywhere }
        .tool-guide h2,.tool-guide h3 { font-family:inherit; color:inherit; margin:28px 0 10px }
        .tool-guide ol { margin-bottom:24px }
        .tool-guide li { margin:8px 0 }
        .tool-guide li::marker { font-weight:700 }
        .tool-guide aside { padding:18px 22px; border-radius:14px; background:var(--surface-warm,#ffedd8); border:1px solid var(--border,#e8c9ae) }
        .tool-guide h3 { margin:0 0 6px }
        .tool-guide details { border-bottom:1px solid var(--border,#e8c9ae) }
        .tool-guide summary { padding:14px 0; cursor:pointer; font-weight:700 }
        .tool-guide details p { margin:0 0 16px }
        .tool-guide nav { margin-top:26px; flex-wrap:wrap }
        .tool-guide a { padding:8px 14px; border:1.5px solid; border-radius:12px; background:var(--surface,#fffdf9) }
        .tool-guide a:hover { background:var(--peach,#ffc98a); text-decoration:none }
        @media(max-width:640px) {
          .tool-page { padding:4px 16px 40px; font-size:16px }
          .tool-title { gap:12px; margin:6px 0 16px }
          .tool-mark { width:52px; height:52px; grid-row:auto; border-radius:14px }
          .tool-mark svg { width:36px; height:36px }
          .tool-title p { grid-column:1 / -1; font-size:15px }
          .tool-panel { padding:18px 14px; border-radius:16px; box-shadow:var(--hard-sm,3px 3px 0 currentColor) }
          .tool-local { font-size:14px; margin:18px 0 24px }
        }
      `}</style>
    </>
  );
}
