// AdSense 低价值整改第二版（2026-12-20 用户批准）：
// 时效已过的 AI大事件系列整系列 noindex；每日eSIM 零图单品文 noindex
// （有图长文保留索引）。URL 保留不删，只退出索引与 sitemap。
const NOINDEX_ESIM = new Set([
  '2026-10-08-每日esim-airalo全球商店',
  '2026-10-08-每日esim-saily广告拦截',
  '2026-10-09-每日esim-esimnet英国号码',
  '2026-10-10-每日esim-005-roamless',
  '2026-10-10-每日esim-006-nomad免费试用',
  '2026-10-10-每日esim-009-holafly无限流量',
  '2026-10-10-每日esim-010-ubigi',
  '2026-10-10-每日esim-011-giffgaff英国原生号码收验证码',
  '2026-10-12-每日esim-yesim瑞士',
  '2026-10-14-每日esim-bnesim',
  '2026-10-15-每日esim-mayamobile',
  '2026-10-16-每日esim-alosim',
  '2026-10-17-每日esim-jetpac贵宾室',
  '2026-10-18-每日esim-gigsky邮轮上网',
  '2026-10-19-每日esim-flexiroam共享流量',
  '2026-10-28-每日esim-silentlink匿名esim余额永不过期',
  '2026-10-30-每日esim-gohub亚洲12国免费试用300mb',
  '2026-10-31-每日esim-nadanada免实名英国号码',
]);

export function isNoindex(slug: string): boolean {
  return slug.includes('ai大事件') || NOINDEX_ESIM.has(slug);
}
