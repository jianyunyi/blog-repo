import type { Metadata } from 'next';
import { CATEGORIES, postsInCategory } from '@/lib/site-content';
import { SITE_URL } from '@/lib/articles';
import { PostCard } from '@/components/post-card';
import { JsonLd } from '@/components/json-ld';

/** Category totals count only the articles assigned to the six themes. */
const sections = CATEGORIES.map((cat) => ({
  cat,
  posts: postsInCategory(cat.key),
}));
const total = sections.reduce((n, s) => n + s.posts.length, 0);

export const metadata: Metadata = {
  title: '教程分类 · 出海实操教程',
  description: `六大教程分类：${sections.map((s) => s.cat.name).join('、')}，共 ${total} 篇中文文章，可按主题浏览。`,
  alternates: { canonical: `${SITE_URL}/categories` },
  openGraph: {
    title: '教程分类 · 出海实操教程',
    description: `六大教程分类，共 ${total} 篇中文文章，按主题浏览。`,
    type: 'website',
    url: `${SITE_URL}/categories`,
  },
};

const collectionPageLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: '教程分类 · 出海实操教程',
  description: `六大教程分类，共 ${total} 篇中文文章，按主题浏览。`,
  url: `${SITE_URL}/categories`,
  isPartOf: {
    '@type': 'WebSite',
    name: '出海实操教程',
    url: SITE_URL,
  },
};

export default function CategoriesPage() {
  return (
    <div className="lp-page">
      <JsonLd data={collectionPageLd} />
      <section className="lp-hero">
        <span className="lp-kicker">六大主题</span>
        <h1
          className="lp-title"
          style={{
            fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
          }}
        >
          教程分类
        </h1>
        <p className="lp-sub">
          六大主题共 {total} 篇中文文章：{sections.map((s) => s.cat.name).join('、')}。
        </p>
      </section>
      <nav className="lp-toc" aria-label="分类目录">
        {sections.map(({ cat, posts }) => (
          <a key={cat.key} href={`/categories/${cat.key}`}>
            {cat.name} · {posts.length} 篇
          </a>
        ))}
      </nav>
      {sections.map(({ cat, posts }) => (
        <section key={cat.key} id={cat.key} className="lp-cat">
          <div className="lp-cat-head">
            <h2
            className="lp-cat-name"
            style={{
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
            }}
          >
            {cat.name}
          </h2>
            <span className="lp-cat-count">{posts.length} 篇</span>
          </div>
          <div className="lp-grid">
            {posts.map((a) => (
              <PostCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      ))}
      <p className="lp-note">
        六大主题共收录 {total} 篇已分类文章。要按日期查看全部文章，请浏览{' '}
        <a href="/articles">最新文章</a>。
      </p>
    </div>
  );
}
