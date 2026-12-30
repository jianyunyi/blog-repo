import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { organizationLd, webPageLd } from '@/lib/structured-data';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SITE_URL } from '@/lib/articles';

export const metadata = {
  title: '使用条款 · 出海实操教程',
  description:
    '出海实操教程的使用条款，说明文章的参考用途、第三方服务与本站的关系、操作责任、转载要求和联系渠道。',
  alternates: { canonical: SITE_URL + '/terms' },
} satisfies Metadata;

export default function TermsPage() {
  return (
    <>
      <JsonLd data={webPageLd(metadata)} />
      <JsonLd data={organizationLd} />
      <SiteHeader />
      <main className="container">
        <article className="post">
          <h1>使用条款</h1>
          <h2>内容的参考用途</h2>
          <p>
            本站记录境外服务的开通与使用经验，内容仅供参考，不构成法律、税务或金融等专业建议。
            如果你的情况涉及这类专业判断，请向具备相应资质的专业人士咨询。
          </p>
          <h2>第三方服务与本站的关系</h2>
          <p>
            本站与文中提到的第三方服务没有隶属或代理关系。本站不代办任何申请、开户或注册，
            也不收取此类费用。相关业务请通过服务方官方渠道办理。
          </p>
          <h2>信息时效与操作责任</h2>
          <p>
            文中的价格、免费额度、申请条件和服务政策都有时效，以第三方官方最新说明为准。
            在提交资料、付款或调整账户前，请自行核实要求与风险。使用者自行决定是否操作，并承担操作后果。
          </p>
          <h2>版权与转载</h2>
          <p>
            本站原创内容的版权归作者所有。引用或转载请注明作者、出处及原文链接。
            涉及第三方素材时，请遵守相应权利人的使用条件。
          </p>
          <h2>联系</h2>
          <p>
            对条款、转载或文章内容有疑问，可发邮件至{' '}
            <a href="mailto:thisontran58@gmail.com">thisontran58@gmail.com</a>，或查看<a href="/contact">联系方式</a>。
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
