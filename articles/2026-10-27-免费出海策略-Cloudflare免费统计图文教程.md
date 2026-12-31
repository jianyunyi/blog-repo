---
category: vps-server
---

# 不装 GA、不弹 Cookie 横幅：Cloudflare 免费统计 5 分钟接上你的出海站

**一句话导读：** 只要想知道"有没有人来、从哪来、哪页最火"，Cloudflare Web Analytics 免费就够了——无 Cookie、无指纹，多数情况下不用挂 Cookie 同意横幅。

## 前置条件

- 一个已有网站（静态站、博客、落地页都行），以及一个免费 Cloudflare 账号
- 不需要改后端、不需要绑卡开通统计本身（统计产品本身免费）

## 分步骤

### 第 1 步：先确认它到底免费、到底能看什么

![Cloudflare 免费统计产品页](img/2026-10-27-web-analytics/step1.png)

Cloudflare 官网把 Web Analytics 定位为"Privacy-first, lightweight, accurate web analytics—for free"：免费、隐私优先、轻量。它看的是访问量、热门页面、来源、国家、设备和真实访客的页面性能（Core Web Vitals），而不是把每个访客的行为串成一条完整路径。

### 第 2 步：按官方文档开通——已接 Cloudflare 的站走自动注入

![官方开通文档](img/2026-10-27-web-analytics/step2.png)

官方开通路径分两条，对号入座：

- **网站已走 Cloudflare 代理：** 控制台 → Web Analytics → Add a site → 从下拉框选域名 → Done，默认就是自动注入（Automatic setup），不用改代码。
- **Cloudflare Pages 项目：** 控制台 → Workers & Pages → 选中项目 → Metrics → 在 Web Analytics 下点 Enable，下一次部署后自动带上统计脚本。
- **没走 Cloudflare 代理的站：** 同样在 Web Analytics 里添加站点，选手动安装（JS Snippet installation），把给你的 beacon 脚本粘到页面 `</body>` 之前。

### 第 3 步：理解它的边界，再决定要不要同时留着 GA

![无 Cookie 横幅实测帖](img/2026-10-27-web-analytics/step3.png)

实测帖的结论很实在：因为不设 Cookie、不做跨站追踪，多数场景下不需要 Cookie 同意横幅；但它天生没有会话、跳出率、转化漏斗、自定义事件这些 GA 式深挖功能。如果你要做漏斗和转化分析，它不是 GA 的替代品；如果你只要"有没有人来"这个答案，它就是最省事的那个。

## 注意事项、费用、坑点

- **费用：** Web Analytics 本身免费。不要把它和 Cloudflare 付费套餐里的其他功能混为一谈。
- **数据保留有上限：** 第三方对照文章指出，Cloudflare Web Analytics 只保留最近 6 个月的数据，7 天后长期数据会做聚合/抽样——要做跨年对比的话，定期把关键数字导出存档。
- **严格 CSP 会悄悄挡住 beacon：** 如果你的站设置了严格的 Content-Security-Policy，统计脚本可能被静默拦截，表现为"装了却一直没数据"，先查 CSP 再怀疑产品。
- **欧盟访客可单独排除：** 官方文档提供"Enable, excluding visitor data in the EU"选项，对欧盟合规有额外顾虑时可用。
- **广告拦截的影响：** 任何浏览器端统计都会被部分拦截插件挡掉一部分，数字当趋势看，别当精确账本。

## 来源

- Cloudflare Web Analytics 产品页：https://www.cloudflare.com/web-analytics/
- Cloudflare 官方开通文档：https://developers.cloudflare.com/web-analytics/get-started/
- DEV 实测帖《Add analytics to your site without a cookie consent banner》：https://dev.to/solca/add-analytics-to-your-site-without-a-cookie-consent-banner-4a11
- Plausible 对照页（保留期与抽样口径）：https://plausible.io/vs-cloudflare-web-analytics

（播客素材：本轮检索中文出海/独立开发播客，未找到与本主题直接相关的单集，故未引用，不编造。）

## 补充：动手前先想清这几件事（2026-12-31 整理）

这一节不补充新的功能，只把上文的开通路径和边界整理成选型判断。Cloudflare Web Analytics 的定位上文已经说清：免费、隐私优先、轻量，看访问量、热门页面、来源、国家、设备和真实访客的页面性能。它适不适合你，取决于你想回答的问题是什么，而不是它免费不免费。

**先写下你想回答的问题，再决定装什么。**如果你只想知道有没有人来、从哪来、哪页最火，它就是最省事的那个：不设 Cookie、不做跨站追踪，多数场景下不用挂 Cookie 同意横幅，站点也清爽。如果你要做会话分析、跳出率、转化漏斗、自定义事件，它天生没有这些，上文明确说它不是 GA 的替代品。两种需求都真实存在，错误的做法是拿轻量工具硬凑漏斗，或者为一个只需要趋势答案的个人站背上全套深挖工具。先定问题，再选工具，顺序不要反。

**三条开通路径对号入座。**网站已走 Cloudflare 代理的，在控制台添加站点、选域名即可，默认自动注入、不用改代码；Pages 项目在项目 Metrics 里启用，下一次部署后自动带上脚本；没走代理的站走手动安装，把 beacon 脚本粘到页面末尾之前。选错路径的典型症状是装了却没数据，所以开通前先确认自己的站属于哪一类。费用上也要分清：统计产品本身免费、不需要绑卡开通，不要把它和 Cloudflare 付费套餐里的其他功能混为一谈。

**装了没数据时，按顺序排查。**第一查接入方式与站点类型是否匹配，自动注入只对走代理的站成立。第二查内容安全策略：严格的 CSP 会悄悄挡住 beacon，表现为装了却一直没数据，先查 CSP 再怀疑产品。第三给数据一点时间并考虑广告拦截的影响：任何浏览器端统计都会被部分拦截插件挡掉一部分，数字当趋势看、别当精确账本，某天数字低不等于没人来。把这三步走完再下结论，能避免反复重装。

**长期使用要提前安排的两件事。**一是数据保留有上限：上文引用的对照口径指出只保留最近六个月、长期数据会聚合抽样，要做跨年对比就定期把关键数字导出存档，不要等到想对比时才发现早期数据已经不在了。二是合规口径的边界：“多数情况下不用挂横幅”不等于任何情况下都不用，对欧盟访客有额外顾虑时，官方提供了排除欧盟访客数据的选项；你的站点面向哪些地区、当地要求如何，仍需自己确认，工具的隐私设计是减负，不是免责。把这两件事在开通当天就想好，这个免费统计才能长期稳定地回答你最初的那个问题：有没有人来、从哪来、哪页最火。

