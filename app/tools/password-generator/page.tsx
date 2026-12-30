import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { SITE_URL } from '@/lib/articles';
import { toolPageLd } from '@/lib/structured-data';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import PasswordGenerator from './client';

const canonical = `${SITE_URL}/tools/password-generator`;

export const metadata = {
  title: '随机密码生成器｜自定义长度、字符类型与批量生成',
  description: '用浏览器本地的随机密码生成器创建 8 至 64 位密码。自由组合大小写字母、数字和符号，查看强度估算，一键复制或批量生成 5 个密码。',
  alternates: { canonical },
} satisfies Metadata;

const webPageLd = toolPageLd('密码生成器', metadata);

export default function PasswordGeneratorPage() {
  return (
    <>
      <JsonLd data={webPageLd} />
      <SiteHeader />
      <main className="tool-page">
        <nav className="tool-trail" aria-label="面包屑导航">
          <a href="/">首页</a><span aria-hidden="true">/</span><a href="/tools/">出海工具箱</a>
        </nav>
        <header className="tool-title">
          <div className="tool-mark" style={{ backgroundColor: '#ffcdbf' }}>
            <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" stroke="currentColor"
              strokeWidth="2.6" fill="none" strokeLinejoin="round" strokeLinecap="round">
              <path fill="white" d="M16 26v-6a16 16 0 0 1 32 0v6h-7v-6a9 9 0 0 0-18 0v6Z" />
              <rect x="10" y="25" width="44" height="33" rx="7" fill="#ffc52f" />
              <circle cx="32" cy="40" r="4" fill="currentColor" /><path strokeWidth="5" d="M32 41v6" />
            </svg>
          </div>
          <h1>密码生成器</h1>
          <p>按网站要求选择长度和字符类型，生成随机密码。</p>
        </header>
        <section className="tool-panel" aria-label="密码生成器">
          <PasswordGenerator />
        </section>
        <p className="tool-local">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#a7e4bc" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2 3.5 5.5v6Q4 18 12 22q8-4 8.5-10.5v-6Z" /><path d="m8 12 3 3 5-6" />
          </svg>
          密码在本地生成，不上传，不保存历史记录。
        </p>
        <article className="tool-guide">
          <h2>使用说明</h2>
          <p>密码生成器通过浏览器的 Web Crypto 接口获取随机数，按所选规则组合字符。每条结果都包含每种已勾选的字符，适合为不同账号分别设置密码。</p>
          <ol>
            <li>拖动滑杆选择 8 至 64 位，也可以用加减按钮微调。打开页面时默认生成 20 位密码。</li>
            <li>根据网站要求勾选字符类型。每次修改设置都会更新结果，想保留的密码请先复制并妥善保存。</li>
            <li>点击“重新生成”获取单条密码，或点击“批量生成 5 个”。批量结果可以逐条复制，也可按行全部复制。</li>
          </ol>
          <aside>
            <h3>使用示例</h3>
            <p>假设某个注册表单最多接受 16 位字符，且只允许英文字母和数字。将长度调为 16，取消“符号”，保留大写字母、小写字母和数字，再复制生成的密码。</p>
          </aside>
          <h2>常见问题</h2>
          <details>
            <summary>强度指示是怎么算的？</summary>
            <p>工具根据长度、字符集和每类至少出现一次的条件，估算符合规则的随机组合数量。它不能判断密码是否泄露，也无法预测某个网站的防护能力。</p>
          </details>
          <details>
            <summary>为什么最后一种字符不能取消？</summary>
            <p>至少需要一种字符才能生成密码。要从纯数字切换到纯字母，可以先勾选字母，再取消数字。</p>
          </details>
          <details>
            <summary>刷新后可以找回刚才的密码吗？</summary>
            <p>工具不保留历史记录。请在刷新或重新生成前，把选定的密码存进密码管理器，并为每个账号使用不同的密码。</p>
          </details>
          <details>
            <summary>复制失败怎么办？</summary>
            <p>浏览器可能限制剪贴板写入。可以选中结果手动复制。系统剪贴板可能保留或同步内容，在共享设备上用完请及时清理。</p>
          </details>
          <nav aria-label="更多工具">
            <a href="/tools/">← 全部工具</a>
            <a href="/tools/iban-checker">IBAN 校验器 →</a>
            <a href="/tools/timezone-converter">时区转换器 →</a>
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
