'use client';

import { usePathname } from 'next/navigation';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/">
          <img
            className="brand-logo"
            src="/logo-mark.svg"
            alt=""
            aria-hidden="true"
            width={34}
            height={34}
          />
          <span className="brand-name">出海实操教程</span>
          <span className="brand-en">Going Global Tutorials</span>
        </a>
        <span className="v-div" aria-hidden="true"></span>
        <nav className="site-nav" aria-label="主导航">
          {!isHome && <a href="/">← 首页 Home</a>}
          <a href={isHome ? '#zh' : '/#zh'}>中文</a>
          <a href={isHome ? '#en' : '/#en'} lang="en">English</a>
          <a href="/about">关于</a>
          <a href="/categories">分类</a>
          <a href="/contact">联系</a>
          <a href="/tools">在线工具</a>
          <a href="https://cs-tool.us.ci/" target="_blank" rel="noopener">
            工具直达
          </a>
        </nav>
      </div>
    </header>
  );
}
