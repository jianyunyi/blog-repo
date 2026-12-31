// 2026-12-30 AdSense 低价值内容整改：针对模板化、缺少实测数据的问题，
// 将三家横评和每日 eSIM 整系列设为 noindex，延续已过时的 AI大事件系列规则。
// 保留文章和原 URL，仅退出搜索索引与 sitemap。
// AdSense 整改第1批（2026-12-31）：时效已过/价值薄的短文退场，
// 保留文章和原 URL，仅退出搜索索引与 sitemap，并随 sinkNoindex 在列表沉底。
const RETIRED_SLUGS = new Set([
  '2026-10-02-ai世界进展开篇', // 开篇宣言，无实测内容
  '2026-10-11-免费域名-freenom已死', // 服务已关停，时效已过
  '2026-10-11-免费esim试用-美国三大运营商30天', // 试用活动时效性强
  '2026-10-20-美国运通mr积分政策变动', // 政策新闻，时效已过
  '2026-10-21-google学生大礼包-aipro打包', // 学生优惠活动，时效性强
  '2026-10-27-ai新闻-openai-gpt61-terra实测图文教程', // 模型发布新闻
  '2026-10-09-lexmount与metamuse注册教程', // 注册路径已变化且无图
]);

export function isNoindex(slug: string): boolean {
  return (
    slug.includes('ai大事件') ||
    slug.includes('每日esim') ||
    slug.includes('三家横评') ||
    RETIRED_SLUGS.has(slug)
  );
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
