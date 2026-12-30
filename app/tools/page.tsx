import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { SITE_URL } from '@/lib/articles';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

const canonical = `${SITE_URL}/tools/`;

export const metadata = {
  title: '出海工具箱｜IBAN校验、时区转换与密码生成器',
  description: '在浏览器中核对 IBAN 格式、换算跨国会议时间、为新账号生成随机密码。三个中文小工具均在本地计算，无需登录。',
  alternates: { canonical },
} satisfies Metadata;

function Globe() {
  return (
    <svg className="kit-globe" viewBox="0 0 400 216" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="194" cy="196" rx="100" ry="6" stroke="none" fill="#e9ccab" />
      <path fill="white" d="M265 77q-6-13 10-17c4-21 33-21 38-3q15-3 17 10 11-1 11 10Z" />
      <g transform="rotate(-14 194 107)">
        <circle cx="194" cy="107" r="86" fill="#8ed2f9" />
        <path fill="#64b8ea" stroke="none" d="M232 32a85 85 0 0 1-97 136A85 85 0 0 0 232 32" />
        <g stroke="#397698" opacity=".68" strokeWidth="1.8">
          <ellipse cx="194" cy="107" rx="44" ry="86" />
          <path d="M108 107h172M122 61q72 16 144 0M122 153q72-16 144 0M194 21v172" />
        </g>
        <g fill="#9fdc87" strokeWidth="2.8">
          <path d="M114 76q12-31 44-47l18 3 2 9-13 8 3 10 12 2 1 9-13 6-4 12-12 5-2 11-15-4-3 9-14-16Z" />
          <path d="M142 109l16-3 12 11 16 3 6 10-9 13-6 2-5 16-13 10-2-21-8-10-1-12-10-8Z" />
          <path d="M210 25l-9 13 5 10-11 10 7 9 10-4 9 7-7 9-16-2-7 10 3 16 13 6 6 24 12-1 15-21-4-9 12-3 2-16 14 4 12-5q-13-46-66-57Z" />
          <path d="M242 144l12-9 7 8-8 12-14 3Z" />
        </g>
        <circle cx="194" cy="107" r="86" />
      </g>
      <path d="M22 130c58-72 105 40 210-2 28-11 47-40 61-50" strokeDasharray="7 8" strokeWidth="2.8" />
      <path fill="white" d="M51 162c-9-11 2-23 13-20 4-27 44-31 52 0q19-5 23 12 13-2 13 8Z" />
      <g fill="#ffc000">
        <path d="M247 53 365 15l-42 85-29-23-21 17 3-30Z" />
        <path d="M276 64 365 15l-76 57-16 22Z" fill="#fff3ca" />
        <path d="m289 72 9 8-25 14Z" fill="#e98a26" />
        <path d="M72 34q1 16 14 17-13 3-14 18-3-15-15-18 13-1 15-17ZM326 131q1 14 13 16-12 1-13 14-2-13-13-14 11-2 13-16Z" strokeWidth="2.6" />
      </g>
      <path d="M41 76v11m-5-6h10m306 34v10m-5-5h10M82 183h38m179-11h-20" strokeWidth="2.7" />
    </svg>
  );
}

function ToolArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 240 150" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="120" cy="132" rx="70" ry="5" fill="currentColor" opacity=".15" stroke="none" />
      {name === 'iban-checker' ? (
        <g>
          <path fill="#fffbec" d="M71 51h89v64H71Z" />
          {[72, 98, 124, 150].map(x => (
            <g key={x} transform={`translate(${x} 0)`}>
              <rect y="55" width="12" height="54" fill="#b4cdf8" />
              <path d="M-2 63h16M-2 104h16" />
            </g>
          ))}
          <path fill="#fffdf4" d="M64 117v-9h105v9m-111 1h116v10H58ZM62 51h109v10H62Z" />
          <path fill="#ffb24d" d="M59 50l55-30q3-2 6 0l54 30Z" />
          <circle cx="117" cy="38" r="6" fill="white" />
          <circle cx="165" cy="106" r="25" fill="#7ed6a8" />
          <path d="m153 105 9 9 16-18" strokeWidth="5" />
          <path d="M45 73 33 77m14 7-6 7m139-56 5-9m4 17 11-4" />
        </g>
      ) : name === 'timezone-converter' ? (
        <g>
          <circle cx="140" cy="71" r="53" fill="#7bbaf0" />
          <g strokeWidth="2.6">
            <ellipse cx="140" cy="71" rx="26" ry="53" />
            <path d="M87 71h106m-53-53v106M97 41q43 15 86 0M97 101q43-15 86 0" />
          </g>
          <circle cx="95" cy="83" r="46" fill="#ffaf58" />
          <circle cx="95" cy="83" r="37" fill="#fffdf4" />
          <path d="M95 52v4m0 54v4M64 83h4m54 0h4M95 65v18l15 9" />
          <circle cx="95" cy="83" r="3" fill="currentColor" />
          <path d="M53 41a56 56 0 0 1 43-16m-7-8 9 8-10 6M199 93q-9 25-36 34m11 5-13-5 5-11" />
        </g>
      ) : (
        <g>
          <path fill="#fffdf4" d="M82 69V50a34 34 0 0 1 68 0v19h-15V50a19 19 0 0 0-38 0v19Z" />
          <rect x="69" y="56" width="94" height="71" rx="13" fill="#ffc52f" />
          <path d="M75 107v7q0 7 8 7h39" stroke="#ffec9d" />
          <path fill="currentColor" d="M113 90a8 8 0 1 1 7 0l2 12h-11Z" />
          <g transform="rotate(-8 162 111)">
            <rect x="124" y="96" width="81" height="32" rx="8" fill="white" />
            {[143, 164, 185].map(x => <path key={x} d={`M${x} 106v12m-5-9 10 6m-10 0 10-6`} strokeWidth="3" />)}
          </g>
          <path d="M53 69 40 64m15 18-11 4m114-40 9-10m1 19 12-2" />
        </g>
      )}
      <path fill="white" strokeWidth="2.5" d="M47 17q1 10 10 12-9 1-10 12-1-11-10-12 9-2 10-12ZM205 55q0 8 8 9-8 1-8 9-1-8-8-9 7-1 8-9Z" />
    </svg>
  );
}

const tools = [
  { slug: 'iban-checker', color: '#ffe397', title: 'IBAN 校验器', intro: '核对国际银行账号的国家代码、长度和校验位，自动分组方便复核。' },
  { slug: 'timezone-converter', color: '#bde5fb', title: '时区转换器', intro: '对照多个城市的当地时间和时差，自动考虑夏令时和跨日变化。' },
  { slug: 'password-generator', color: '#ffcdbf', title: '密码生成器', intro: '自定义长度和字符类型，生成随机密码，支持一次生成 5 个。' },
];

const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '出海工具箱',
  description: metadata.description,
  url: canonical,
  itemListElement: tools.map((tool, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: tool.title,
    url: `${canonical}${tool.slug}`,
  })),
};

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={itemListLd} />
      <SiteHeader />
      <main className="kit">
        <header className="kit-intro">
          <div>
            <span className="kit-tag" lang="en">Global Toolkit</span>
            <h1>出海<span>工具箱</span></h1>
            <p>跨境汇款、跨时区协作和账号安全的常用工具。</p>
          </div>
          <Globe />
        </header>
        <nav aria-label="全部工具" className="kit-links">
          {tools.map(tool => (
            <a key={tool.slug} href={`/tools/${tool.slug}`}>
              <div className="kit-art" style={{ backgroundColor: tool.color }}><ToolArt name={tool.slug} /></div>
              <div className="kit-info">
                <h2 className="section-title">{tool.title}
                  <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                </h2>
                <p>{tool.intro}</p>
              </div>
            </a>
          ))}
        </nav>
        <p className="kit-local">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#a7e4bc" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2 3.5 5.5v6Q4 18 12 22q8-4 8.5-10.5v-6Z" /><path d="m8 12 3 3 5-6" />
          </svg>
          全部在浏览器本地计算，不上传输入或结果。
        </p>
        <section className="kit-help">
          <h2 className="section-title">常见问题</h2>
          <details><summary>第一次使用，怎么试算？</summary><p>点击上方卡片即可使用，无需注册。例如，要约伦敦同事开会，打开时区转换器，把源时区设为北京，选好会议日期并输入 16:00，再看伦敦一栏的时间。</p></details>
          <details><summary>汇款前通过 IBAN 校验就够了吗？</summary><p>校验只能发现部分录入错误。还要通过可信渠道向收款人确认户名、账号和银行要求的其他资料。</p></details>
          <details><summary>关掉页面后还能找回生成的密码吗？</summary><p>不能。工具不会保存密码记录。请先将新密码存入密码管理器，再关闭页面。</p></details>
          <nav aria-label="站内导航"><a href="/">返回首页</a><a href="/tools/" aria-current="page">全部工具</a></nav>
        </section>
      </main>
      <SiteFooter />
      <style>{`
        .kit { max-width:1080px; margin:auto; padding:32px 20px 64px; color:var(--text,#522c25) }
        .kit-intro { display:flex; align-items:center; justify-content:space-between; gap:16px; margin:0 0 32px }
        .kit-tag { display:flex; align-items:center; gap:10px; font:700 14px var(--mono,monospace); letter-spacing:.17em; text-transform:uppercase }
        .kit-tag:before { content:''; width:30px; height:4px; background:var(--accent,#ffc000); border-radius:4px }
        .kit h1,.kit h2 { letter-spacing:normal; font-family:inherit; color:inherit; font-weight:800 }
        .kit h1 { font-size:clamp(42px,5vw,64px); margin:12px 0 16px; line-height:1.25; letter-spacing:.03em }
        .kit h1 span { position:relative; isolation:isolate }
        .kit h1 span:before { content:''; position:absolute; inset:72% -2% 4%; background:var(--accent,#ffc000); transform:rotate(-2deg); border-radius:45% 14% 51% 12%; z-index:-1 }
        .kit-globe { width:38%; max-width:380px; margin-right:2% }
        .kit p { margin:0; line-height:1.75 }
        .kit-intro p { font-size:17px }
        .kit-links { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:24px }
        .kit-links a { overflow:hidden; background:var(--surface,#fffdf9); color:inherit; border:2.5px solid; border-radius:20px; box-shadow:var(--hard-lg,5px 5px 0 currentColor); transition:transform .15s,box-shadow .15s }
        .kit-links a:is(:hover,:focus-visible) { text-decoration:none; transform:translate(-2px,-3px); box-shadow:7px 8px 0 currentColor }
        .kit-art { height:164px; display:flex; justify-content:center; border-bottom:2px solid }
        .kit-art svg { height:100%; max-width:100% }
        .kit-info { padding:20px 22px 24px }
        .kit-info h2 { display:flex; align-items:center; justify-content:space-between; gap:4px; margin:0 0 10px; font-size:24px }
        .kit-info svg { border:2px solid; background:var(--accent,#ffc000); border-radius:50%; padding:3px; flex:none }
        .kit-info p { font-size:16px; color:#714c3d }
        .kit .kit-local { display:flex; align-items:center; justify-content:center; gap:10px; margin:36px 0 52px; font-size:15px }
        .kit-local svg { flex:none }
        .kit-help { border-top:2px dashed var(--border,#e8c9ae); padding-top:30px }
        .kit-help h2 { font-size:24px; margin:0 0 12px }
        .kit-help details { border-bottom:1px solid var(--border,#e8c9ae) }
        .kit-help summary { cursor:pointer; padding:14px 0; font-weight:700 }
        .kit-help p { margin-bottom:18px }
        .kit-help nav { display:flex; gap:28px; margin-top:24px }
        .kit-help a { color:inherit; text-decoration:underline; text-underline-offset:4px; padding-block:8px }
        @media(max-width:900px) {
          .kit-links { gap:16px }
          .kit-info { padding:16px }
          .kit-info h2 { font-size:20px }
          .kit-intro p { max-width:23em }
        }
        @media(max-width:740px) {
          .kit { padding:24px 18px 40px }
          .kit-intro { position:relative; margin-bottom:22px }
          .kit-tag { font-size:11px }
          .kit h1 { font-size:clamp(32px,8.8vw,46px); margin:10px 0 14px }
          .kit-globe { position:absolute; top:0; right:0; margin:0; width:36%; max-width:150px }
          .kit-intro p { font-size:15px; max-width:none }
          .kit-links { grid-template-columns:1fr; gap:18px }
          .kit-links a { display:flex; border-radius:16px; box-shadow:var(--hard-sm,3px 3px 0 currentColor) }
          .kit-art { width:31%; flex:none; align-items:center; height:auto; border:0; border-right:2px solid; overflow:hidden }
          .kit-art svg { max-width:120%; width:146px; flex:none; height:auto }
          .kit-info { padding:14px; flex:1 }
          .kit-info h2 { font-size:18px; margin-bottom:6px }
          .kit-info p,.kit .kit-local { font-size:14px }
          .kit-info svg { width:27px; height:27px; padding:2px }
          .kit .kit-local { margin:28px 0 }
        }
        @media(max-width:360px) { .kit-info { padding:10px } .kit-info h2 { font-size:16px } }
      `}</style>
    </>
  );
}
