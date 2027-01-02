---
category: ai-tools
---

# 给独立站加载开源库不用自己扛带宽：jsDelivr 免费 CDN 2027 年 1 月实测，版本少写一位就悄悄换大版本

**导读**：独立站、落地页、工具站总要加载 jQuery、Bootstrap、Vue 这类开源库。把文件放自己服务器，带宽和缓存都得自己扛；jsDelivr 是个免费公共 CDN，npm 和 GitHub 上的开源文件拼一条 URL 就能加载，不用注册、不用绑卡、没有付费档。我 2027-01-02 亲手测了一遍：精确版本缓存一年、自动压缩能把 544KB 的 lodash 压到 73KB、多个文件能合并成一个请求。最大的坑不在速度，在版本写法——`@3` 和 `@latest` 今天实际发给我的分别是 jQuery 3.8.0 和 4.1.0，少写一位，页面就可能在你睡觉时换了大版本。

**最后核实：2027-01-02**

## 前置条件（需要什么）

- 一个能改 HTML 的网站，或者只是想验证链接的浏览器。用不着注册账号、绑卡或申请 API Key，本次全程花费 0 美元。
- 要加载的库得是开源的、且已经发布在 npm 或公开 GitHub 仓库里。jsDelivr 条款写明只服务开源文件，不能当通用文件托管用：拿它存视频、备份、私有文件都违规，HTML 文件它还会以纯文本（text/plain）发出来，防的就是有人拿它当免费建站空间——我实测请求 jQuery 仓库的 test/index.html，返回的正是 text/plain。
- 本次实测 2027-01-02（北京时间）完成，统一用 jQuery、lodash、normalize.css、Bootstrap、Vue 五个真实库测了版本别名、自动压缩、文件合并、ESM、缓存头、报错形态，并和 unpkg、cdnjs 对照了同一文件。

![jsDelivr 官网：面向开源项目的免费 CDN，npm / ESM / GitHub / WordPress 四个入口](img/2027-01-02-jsdelivr免费cdn实测/step1.png)

## 步骤一：npm 入口，拼 URL 就能用，但版本必须写死

npm 上任何公开包的文件都能这样加载：

```
https://cdn.jsdelivr.net/npm/包名@版本/文件路径
https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js
```

实测结果：

- **精确版本 `@3.7.1`**：200，87,533 字节，响应头 `Cache-Control: public, max-age=31536000, immutable`——浏览器缓存整整一年且不回源校验。带 gzip 压缩后实际传输 30,394 字节，Brotli 27,445 字节。CORS 是 `*`，网页里跨域 fetch 没问题。
- **版本范围 `@3`**：同样 200，但实际发的是 **jQuery 3.8.0**（88,176 字节），不是我以为的 3.7.1。响应头 `x-jsd-version: 3.8.0` 写明了真实版本，缓存只有 7 天（max-age=604800），CDN 侧 12 小时（s-maxage=43200）。
- **`@latest`**：实际发的是 **jQuery 4.1.0**（78,965 字节）。也就是说，写 `@latest` 的页面，jQuery 从 3.x 跳到 4.x 是自动发生的，API 有破坏性变更时页面直接挂，你还查不到是哪天变的。
- **不写文件路径**（只写到包名@版本）：会返回 package.json 里声明的默认文件，本次返回的就是 jquery.min.js 本身（87,533 字节）。方便，但默认文件由包作者决定，换版本时可能换文件，生产环境建议把路径写全。

判断：生产站一律写死精确版本（`@3.7.1` 这种三段式）。范围和 latest 只适合临时演示页。想确认自己页面实际加载的是哪个版本，看响应头 `x-jsd-version`，不用猜。

![同一个 jQuery，三种版本写法实际发出的三个版本](img/2027-01-02-jsdelivr免费cdn实测/step2.png)

## 步骤二：自动压缩和文件合并，两个白送的功能

包里没有 .min 文件时，把文件名改成 .min.js / .min.css，jsDelivr 会现场压缩：

```
https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js
https://cdn.jsdelivr.net/npm/normalize.css@8.0.1/normalize.min.css
```

实测：lodash 原文件 544,098 字节，自动压缩后 **73,015 字节**，小了 87%；normalize.css 从 6,138 压到 2,153 字节，小了 65%。压缩文件头部会注明「Minified by jsDelivr」和原始路径。

多个文件还能合并成一个请求：

```
https://cdn.jsdelivr.net/combine/npm/jquery@3.7.1/dist/jquery.min.js,npm/lodash@4.17.21/lodash.min.js
```

实测合并后 160,905 字节、一个请求、同样一年 immutable 缓存。老式多脚本页面能少几次往返。

两个注意点：

- 自动压缩、合并、ESM 这类**动态生成的文件不要加 SRI**（integrity 校验）。文件头里官方自己写了「Do NOT use SRI with dynamically generated files」，因为生成结果可能随工具升级而变，哈希对不上浏览器会直接拒绝执行。
- SRI 只用在写死版本的原始文件上。我实测 jQuery 3.7.1 的 sha384 是 `1H217gwSVyLSIfaLxHbE7dRb3v4mYCKbpQvzx0cegeju1MVsGrX5xXxAvs/HgeFs`，和 jQuery 官网公布的一致，可以放心写进 script 标签。

## 步骤三：GitHub 入口和 ESM 入口

没发 npm 的开源项目走 GitHub 入口，格式是 `/gh/用户/仓库@版本/文件`：

```
https://cdn.jsdelivr.net/gh/twbs/bootstrap@v5.3.3/dist/css/bootstrap.min.css
```

实测 Bootstrap 5.3.3 的 CSS：200，232,803 字节，一年 immutable 缓存，和 npm 入口一致。版本可以写发布标签（v5.3.3）或 commit 哈希，这两种都是不可变、长缓存；写分支名（@main）也能用，我实测返回 200，但缓存变成浏览器 7 天、CDN 12 小时，内容会随仓库更新而变，生产环境别用分支。

现代前端要 ESM 模块，在包名后加 `/+esm`：

```
https://cdn.jsdelivr.net/npm/vue@3.5.13/+esm
```

实测返回 443 字节的包装模块（注明由 Rollup + esbuild 打包），可以直接在浏览器里 `import`。同样属于动态生成，不要加 SRI。

报错形态也测了：文件路径写错回 404 纯文本「Couldn't find the requested file … in jquery.」，包名不存在回 404「Failed to fetch version info …」。报错说人话，排错不用猜。查某个包有哪些版本可以用数据接口 `https://data.jsdelivr.com/v1/packages/npm/jquery`，实测 200 返回版本清单 JSON。

![自动压缩、合并、ESM 三个功能的实测数据](img/2027-01-02-jsdelivr免费cdn实测/step3.png)

## 步骤四：和 unpkg、cdnjs 对照，速度不是选它的理由

同一文件 jQuery 3.7.1，三家返回的字节完全一致（哈希相同，87,533 字节）。我从当前网络各请求 5 次，总耗时都在 0.17–0.42 秒之间来回，单点测速分不出高下，谁快取决于访客在哪。第三方 2026-12-22 用 39 个地点测同一文件的结论也是 jsDelivr 与 cdnjs 打平、unpkg 略慢（来源见文末）。

选 jsDelivr 的真正理由是覆盖面和容灾：unpkg 只有 npm，cdnjs 只有社区收录的约六千个库，jsDelivr 是 npm + GitHub + WordPress 全覆盖；底层同时用 Cloudflare、Fastly 等多家 CDN 互相备份，一家挂了自动切。写死版本的 URL 还有一年缓存加永久存储，包作者就算从 npm 撤包，已发出的文件通常还能继续访问——这对老页面是实打实的保险。

## 注意事项、费用、坑点

- **费用 0 美元，没有付费档**。官方明示无带宽和请求量限制。代价是没有 SLA、没有客服合同，免费公共设施，重要业务自己留一份本地副本做兜底。
- **体积上限**：npm 包超过 150MB、GitHub 单文件超过 20MB 默认不服务，要更高上限得去官方仓库提 issue 申请。图片、视频这类大文件本来就不该走它。
- **只能开源**：条款禁止当通用文件托管（视频、备份、图床、私有文件）。自己写的闭源 JS 想加速，用自己的对象存储或 Cloudflare Pages，别蹭这个。
- **缓存刷新受限**：精确版本和 commit 的 URL 内容不可变、改不了，写错了只能换新版本 URL；别名和分支的缓存清理（purge）要先发邮件申请权限且有限流。发版流程要按「新版本新 URL」设计，别指望覆盖同名文件立刻生效。
- **国内访问**：官方早年宣传过与国内公司合作、有 ICP 许可，但我这次没法从国内网络实测。第三方 2026 年的实测数据是：2026-08 阿里云张家口节点 72/72 次成功、首字节中位 660ms，北京移动家宽 36/36 成功；但 GreatFire 2026-12-23 的测试里 5 次有 1 次受干扰。结论：国内能通但不稳，面向国内访客的站别把关键脚本只押它一家，至少加本地兜底（script 加载失败时切本地文件）。
- **版本别名是最常见的自伤**：`@3`、`@latest`、不写版本，都会让页面在无感知下换版本。官网示例里自己都写了「you should NOT use this in production」。

![上限与坑点清单](img/2027-01-02-jsdelivr免费cdn实测/step4.png)

## 结论：谁该用，谁别用

- **该用**：独立站、落地页、工具站加载开源库（jQuery、Bootstrap、Vue、图表库等），想省带宽、要一年长缓存、怕原作者撤包。写死精确版本 + SRI（原始文件），这是最稳的用法。
- **慎用**：访客主要在国内且脚本是关键路径的站——能通但有抖动，必须加本地兜底，或者干脆把文件放自己服务器。
- **别用**：闭源自有文件、图片视频托管、私有仓库文件、需要 SLA 和即时缓存清理的业务。这些不是它的定位，条款也不许。

一句话：jsDelivr 解决的是「开源库的全球分发」这一个问题，解决得很好且免费；把它当免费图床或免费服务器，迟早被条款或缓存教做人。

## 来源

- jsDelivr 官网与文档（npm/GitHub/ESM 入口、合并、缓存、purge、限制）：https://www.jsdelivr.com/documentation ，核实日期 2027-01-02
- jsDelivr 官方仓库 README（150MB/20MB 上限、无带宽限制、缓存策略）：https://github.com/jsdelivr/jsdelivr ，核实日期 2027-01-02
- 第三方三家 CDN 对照实测（2026-12-22，39 个地点测 jQuery 3.7.1）：https://blog.blazingcdn.com/en-us/jsdelivr-vs-unpkg-vs-cdnjs-best-free-cdn-for-open-source-projects ，核实日期 2027-01-02
- 国内可达性第三方实测汇总（阿里云张家口 72/72、北京移动 36/36、GreatFire 2026-12-23）：https://www.chinawebfoundry.com/resources/china-web-guide/javascript-cdn-china/ ，核实日期 2027-01-02
- GitHub + jsDelivr 图床实践与踩坑（缓存脏读、LFS 指针、备用域名）：https://clawd.org.cn/forum/post?id=48104 ，核实日期 2027-01-02
- 本次实测的全部状态码、体积、耗时、响应头、SRI 哈希均为 2027-01-02 当天实际请求的记录；国内访问未亲手实测，已在正文标注并引用第三方数据。
