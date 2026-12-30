import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SITE_URL, findArticle, zhArticles, type Article } from '@/lib/articles';
import { CATEGORIES, HOT_POSTS, categoryCount, oneLineSummary, postHref, topicLabel } from '@/lib/site-content';

const title = '出海实操教程 · Going Global Tutorials';
const description =
  'jianyunyi 的出海实操笔记，涵盖免费域名与邮箱、VPS、eSIM 保号、跨境收款、税号身份与 AI 工具。记录亲手操作的过程、核实日期和遇到的问题，未实测的内容会注明。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL },
  openGraph: { title, description, type: 'website', url: SITE_URL },
  twitter: { card: 'summary_large_image', title, description },
};

const webSiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: '出海实操教程',
  alternateName: 'Going Global Tutorials',
  url: SITE_URL,
  inLanguage: 'zh-CN',
  description,
};

const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '出海实操教程',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: SITE_URL + '/logo-mark.svg' },
};

const featuredSlugs: Record<string, string> = {
  'domain-email': '2026-11-17-免费域名-stackryze图文教程',
  'tax-id': '2026-10-17-各国税号申请实录',
  payment: '2026-10-31-境外银行-wise多币种账户图文教程',
};
const featured = CATEGORIES.flatMap(({ key }) => {
  const slug = featuredSlugs[key];
  const article = slug ? findArticle(slug) : HOT_POSTS.find((a) => a.category === key);
  return article ? [article] : [];
});
const recent = zhArticles().slice(0, 6);

const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '精选实测长文',
  itemListElement: featured.map((a, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: SITE_URL + postHref(a),
    name: a.title,
  })),
};

function PostGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="grid">
      {articles.map((a) => (
        <a className="card" href={postHref(a)} key={a.slug}>
          <div className="card-body">
            <div className="card-top">
              <time className="card-date" dateTime={a.date}>{a.date}</time>
              <span className="tag tag-zh">{topicLabel(a)}</span>
            </div>
            <h3 className="card-title">{a.title}</h3>
            <p className="card-summary">{oneLineSummary(a, 105)}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={webSiteLd} />
      <JsonLd data={organizationLd} />
      <JsonLd data={itemListLd} />
      <SiteHeader />
      <main className="container home-page">
        <section className="hero" aria-labelledby="home-title">
          <div className="hero-panel">
            <h1 id="home-title">出海实操教程</h1>
            <p className="hero-sub" lang="en">Going Global Tutorials</p>
            <p className="hero-intro">
              免费域名与邮箱、VPS、eSIM 保号、跨境收款、税号身份和 AI 工具。
              实测教程记录我亲手操作的过程、遇到的问题和核实日期。看完可以判断哪条路适合自己，以及下一步需要核实什么。
            </p>
          </div>
        </section>

        <section id="zh" aria-labelledby="latest-title">
          <h2 id="latest-title" className="section-title">
            <span className="marker" aria-hidden="true" />最新文章
          </h2>
          <PostGrid articles={recent} />
          <p><a href="/articles">查看全部文章 →</a></p>
        </section>

        <section aria-labelledby="featured-title">
          <h2 id="featured-title" className="section-title">
            <span className="marker" aria-hidden="true" />精选实测长文
          </h2>
          <PostGrid articles={featured} />
        </section>

        <section aria-labelledby="categories-title">
          <h2 id="categories-title" className="section-title">
            <span className="marker" aria-hidden="true" />按分类浏览
          </h2>
          <nav className="lp-toc" aria-labelledby="categories-title">
            {CATEGORIES.map(({ key, name }) => (
              <a key={key} href={'/categories/' + key}>{name} · {categoryCount(key)} 篇</a>
            ))}
          </nav>
        </section>

        <section className="post home-author" aria-labelledby="author-title">
          <h2 id="author-title">谁在写，怎么写</h2>
          <p>
            我是 jianyunyi，在国内动手开通和使用境外服务。文章选题来自本人办过的手续和踩过的坑。
            我会写明操作走到了哪一步、哪些问题还没有结果，并标注信息的核实日期。没有亲手实测的内容会注明。
          </p>
          <p>
            价格、免费额度和政策可能变动，付费或提交资料前请以官方最新说明为准。
            发现错误或步骤过时，欢迎发邮件到 <a href="mailto:thisontran58@gmail.com">thisontran58@gmail.com</a>。
            了解<a href="/about">关于本站</a>和<a href="/contact">联系方式</a>。
          </p>
          <p id="en" lang="en">
            This site publishes in Chinese. Visit the <a href="https://jianyunyi.blogspot.com">Blogger site for English posts</a>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
