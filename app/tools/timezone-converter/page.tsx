import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { SITE_URL } from '@/lib/articles';
import { toolPageLd } from '@/lib/structured-data';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import TimezoneConverter from './client';

const canonical = `${SITE_URL}/tools/timezone-converter`;

export const metadata = {
  title: '时区转换器｜北京、伦敦、纽约等城市时间与时差查询',
  description: '选择源时区和日期时间，同步查看北京、伦敦、纽约、洛杉矶、东京、悉尼及 UTC 等地的当地时间。时区转换自动考虑夏令时，标出跨日和时差。',
  alternates: { canonical },
} satisfies Metadata;

const webPageLd = toolPageLd('时区转换器', metadata);

export default function TimezoneConverterPage() {
  return (
    <>
      <JsonLd data={webPageLd} />
      <SiteHeader />
      <main className="tool-page">
        <nav className="tool-trail" aria-label="面包屑导航">
          <a href="/">首页</a><span aria-hidden="true">/</span><a href="/tools/">出海工具箱</a>
        </nav>
        <header className="tool-title">
          <div className="tool-mark" style={{ backgroundColor: '#bde5fb' }}>
            <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" stroke="currentColor"
              strokeWidth="2.6" fill="none" strokeLinejoin="round" strokeLinecap="round">
              <circle cx="38" cy="26" r="21" fill="#7bbaf0" /><ellipse cx="38" cy="26" rx="10" ry="21" />
              <path d="M17 26h42M20 15q18 6 36 0M20 37q18-6 36 0" />
              <circle cx="25" cy="37" r="20" fill="#ffaf58" /><circle cx="25" cy="37" r="15" fill="#fffdf4" />
              <path d="M25 28v9l7 4" />
            </svg>
          </div>
          <h1>时区转换器</h1>
          <p>选定当地时间，对照各城市的日期、时间和时差。</p>
        </header>
        <section className="tool-panel" aria-label="时区转换器">
          <TimezoneConverter />
        </section>
        <p className="tool-local">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#a7e4bc" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2 3.5 5.5v6Q4 18 12 22q8-4 8.5-10.5v-6Z" /><path d="m8 12 3 3 5-6" />
          </svg>
          本地换算，不上传所选日期和时间。
        </p>
        <article className="tool-guide">
          <h2>使用说明</h2>
          <p>同一场线上会议，邀请函上的日期和时间可能因城市而异。转换器把你输入的当地时间换算为同一时刻在其他时区的读数，方便安排会议、直播或服务上线。</p>
          <ol>
            <li>把源时区设为邀请函标注的城市，再填入当地日期和时间。点击“此刻”可读入该城市的当前时间。</li>
            <li>查看目标城市的时间和日期。“快”和“慢”以源时区为准，跨过午夜时会标明前一天或后一天。</li>
            <li>切换源时区会保留输入框中的日期和时间，按新城市的当地时间重新换算。</li>
          </ol>
          <aside>
            <h3>使用示例</h3>
            <p>把源时区设为北京，日期选 2026 年 7 月 15 日，时间填 16:00。伦敦是当天 09:00，纽约是当天 04:00。如果把日期改为 2026 年 1 月 15 日，伦敦和纽约分别变为 08:00 和 03:00。</p>
          </aside>
          <h2>常见问题</h2>
          <details>
            <summary>同一对城市的时差为什么会变？</summary>
            <p>有些地区在一年中的部分时间实行夏令时，各地切换日期也可能不同。工具通过浏览器的 Intl 日期时间接口按所选日期换算，未来的规则变动需要设备更新时区数据。</p>
          </details>
          <details>
            <summary>为什么有的时间不能选择，有的要选两次中的一次？</summary>
            <p>时钟向前拨时会跳过一段时间，请改选存在的时间。时钟回拨时，同一个钟面时间会出现两次，请根据邀请函上的 UTC 偏移量选择第一次或第二次。</p>
          </details>
          <details>
            <summary>UTC+05:30 代表什么？</summary>
            <p>UTC 是协调世界时。UTC+05:30 表示当地时间比 UTC 快 5 小时 30 分钟。例如 UTC 的 08:00 对应新德里的 13:30。</p>
          </details>
          <details>
            <summary>北京为什么显示 Asia/Shanghai？</summary>
            <p>这是浏览器用于北京时间的时区标识。选择北京后，可以直接输入北京时间，无需手动加减 8 小时。</p>
          </details>
          <nav aria-label="更多工具">
            <a href="/tools/">← 全部工具</a>
            <a href="/tools/iban-checker">IBAN 校验器 →</a>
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
