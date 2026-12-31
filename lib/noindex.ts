// 2026-12-30 AdSense 低价值内容整改：针对模板化、缺少实测数据的问题，
// 将三家横评和每日 eSIM 整系列设为 noindex，延续已过时的 AI大事件系列规则。
// 保留文章和原 URL，仅退出搜索索引与 sitemap。
export function isNoindex(slug: string): boolean {
  return slug.includes('ai大事件') || slug.includes('每日esim') || slug.includes('三家横评');
}

/**
 * AdSense 整改第0批（2026-12-31）：站内列表排序把 noindex 模板系列沉底，
 * 核心实测长文在前；组内保持原有日期倒序。只调排序，不删文、不动样式。
 */
export function sinkNoindex<T extends { slug: string }>(list: T[]): T[] {
  return [
    ...list.filter((a) => !isNoindex(a.slug)),
    ...list.filter((a) => isNoindex(a.slug)),
  ];
}
