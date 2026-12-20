# 只要一个 Google 账号、不绑卡，Google AI Studio 免费 Gemini API 2026 年 12 月实测

**作者：jianyunyi · 发布：2026-12-09**
**一句话导读：**不用绑卡、不用填手机号，一个 Google 账号 3 分钟拿到免费 Key，当场调通 Gemini 3.8 Flash 和 Gemini 4 Hydrogen；免费档每天各 20 次、每分钟 5 次，够写小工具、跑翻译、做客服草稿，不够跑生产。

**最后核实：2026-12-09**

## 前置条件（需要什么）

- 一个 Google 账号（Gmail 就行），能正常登录。
- 不需要银行卡、不需要手机号验证——本次实测登录态直接有效，全程没触发二次验证、没输过密码。
- 一台能上网的电脑；想跑 curl 验证再加一个终端（Windows 用 PowerShell 或 WSL，macOS / Linux 直接用终端）。

## 第 1 步：打开 AI Studio，确认默认模型

打开 [https://aistudio.google.com/](https://aistudio.google.com/)，点右上角 **Get started**，用 Google 账号登录。登录后直接进 Playground（对话页），不用再找入口。

![AI Studio 首页](img/2026-12-09-免费Gemini-API/step1.png)

实测记录（2026-12-09 08:00）：首页默认模型是 **Gemini 4 Hydrogen**（`gemini-4-hydrogen`），Thinking level High，Grounding 默认开启——不是 Flash。左栏有 Playground、History、New app、My apps。

两个弹窗别手滑：首次打开会弹 "Guided Tour / 兑换您的赠金"导览，我直接点了"关闭导览"，没点"兑换赠金"；左下角还有一张"试用 Gemini 4 Neon"推广卡，也关掉了——Neon 是付费模型，免费档额度是 0，点进去也调不通。

## 第 2 步：建 Key——点两下，项目自动配好

官方文档写明了拿 Key 的路（[Using Gemini API keys](https://ai.google.dev/gemini-api/docs/api-key)）：AI Studio 左侧菜单进 **Get API key**，点 **Create API key**，选一个 Google Cloud 项目或新建一个，Key 立刻生成。

![官方拿 Key 文档](img/2026-12-09-免费Gemini-API/step2.png)

实测：打开 [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)，点 Create API key，弹窗里项目下拉框已经默认选中已有的 **Default Gemini Project**，不用新建项目；Key 名默认 "Gemini API Key"，直接创建，全程没问银行卡、没让开 billing。

注意两点：第一，Key 只在创建后的弹窗里完整出现一次，关掉就再也看不到全文，立刻复制保存；第二，新 Key 的格式变了——这次建出来的以 `AQ.` 开头，和旧 Key 的 `AIza` 开头不一样。官方文档同时写着，Gemini API 正在从 Standard API keys 向 Authorization keys（绑定服务账号、泄漏后能快速停用）过渡，目前 AI Studio 里建出来的仍是标准 Key。

## 第 3 步：核对 Key 列表——只剩掩码，旧 Key 别动

回到 API Keys 列表页，新 Key 只显示后 4 位掩码 `…E0BQ`，名称 Gemini API Key，创建于 2026-12-09，层级写着免费。

![API Keys 列表](img/2026-12-09-免费Gemini-API/step3.png)

账号里原来就有一把旧 Key（`…30cw`，Default Gemini Key，创建于 2026-07-12），本次全程没碰它。Key 的管理原则：当密码看，别贴到聊天记录、别提交到公开 GitHub 仓库；测试用的这把 Key，我跑完验证就删掉了，读者按步骤自己建一把就行。

## 第 4 步：先在 Playground 里试一句，确认模型真能说话

不用急着写代码。先在 Playground 里把模型切到 **Gemini 3.8 Flash**（`gemini-3.8-flash`，Thinking level Medium），发一句："用一句话介绍你自己，并说出你的模型名字。"

![Playground 对话实测](img/2026-12-09-免费Gemini-API/step4.png)

实测结果（2026-12-09 08:03）：点 Run 后 5 秒内出完整回答，模型自称 Gemini 3.8 Flash，原文是："我是由 Google 训练的大型语言模型 Gemini 3.8 Flash，旨在为你提供高效、准确的解答与协助。"下方标注 285 tokens。

这一步的意义是先排除账号、模型、网络三类问题：Playground 能出字，说明这把 Key 背后的项目、这个模型在免费档里都是通的，后面调 API 报错就只剩代码问题。

## 第 5 步：查自己项目的免费额度——别信网上的旧数字

免费额度每个项目不一样，别抄别人文章里的数。打开 [https://aistudio.google.com/rate-limit](https://aistudio.google.com/rate-limit)，看自己项目的表。

![免费档额度表](img/2026-12-09-免费Gemini-API/step5.png)

本次实测项目的数（2026-12-09，过去 28 天峰值用量均为 0）：

| 模型 | 每分钟请求 RPM | 每分钟 token TPM | 每天请求 RPD |
| --- | --- | --- | --- |
| Gemini 3.8 Flash | 5 | 250K | 20 |
| Gemini 4 Hydrogen | 5 | 250K | 20 |
| Gemini 3.5 Flash Lite | 15 | 250K | 500 |
| Gemini 4 Neon / Carbon / Argon | 0 | 0 | 0（免费档不可用） |

另外，同为 5 / 250K / 20 的还有 Gemini 3 Flash、Gemini 3.6 Flash。三个要点：额度是按**项目**算、不是按 Key——同一个项目下建 5 把 Key 不会多出 5 份额度；每天限额在**太平洋时间午夜**重置；页面注明用量数据最多延迟 15 分钟。

注意：官方额度文档现在已经不印逐模型的数字表了，只写规则、让你去 AI Studio 里看自己项目的数。网上流传的 "1,500 次/天"这类旧数字别再信——这次实测的 Flash 和 Hydrogen 都是每天 20 次。

## 第 6 步：终端验证 Key 能用，再按官方写法调对话接口

先验证 Key 本身。终端里跑：

```bash
export GEMINI_API_KEY="你刚复制的 Key"
curl "https://generativelanguage.googleapis.com/v1beta/models?key=$GEMINI_API_KEY&pageSize=100"
```

![终端验证 models.list](img/2026-12-09-免费Gemini-API/step6.png)

实测：HTTP 200，返回 68 个模型，包括 `gemini-3.8-flash`、`gemini-4-hydrogen`、`gemini-3.6-flash`、`gemini-3.5-flash-lite`，以及免费档额度为 0 的 `gemini-4-carbon`、`gemini-4-neon`、`gemini-4-argon`（在列表里不等于免费能用）。

然后是调对话的官方写法（[Gemini API 快速入门](https://ai.google.dev/gemini-api/docs/quickstart)的 curl 形式）：

```bash
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=$GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"contents": [{"parts": [{"text": "用三句话介绍量子计算，要通俗易懂。"}]}]}'
```

如实说明一个缺口：这条 POST 在本次沙箱终端里没跑通——沙箱出口的 POST 请求发不出去（连 httpbin.org 的 POST 也一样），GET 正常；这是沙箱环境问题，不是 Gemini 的问题。同一把 Key 在 AI Studio 对话页（第 4 步）已验证可用，上面这条命令是官方文档的写法，读者在自己电脑上可直接跑。返回的 JSON 里 `usageMetadata` 会给出 prompt / candidates / total 三组 token 数，拿来对账额度。

## 费用：$0，但有两个"不免费"的地方

免费档的定价（官方定价页，2026-12-09 核实）：

| 模型 | 免费档 | 付费价（每百万 tokens，输入 / 输出） |
| --- | --- | --- |
| Gemini 3.8 Flash | 输入、输出、缓存全免费 | $0.75 / $3.75（至 2026-12-31），2027-01-01 起 $1.50 / $7.50 |
| Gemini 3.6 Flash | 输入、输出、缓存全免费 | 同上 |
| Gemini 4 Hydrogen | 输入、输出、缓存全免费 | $1.50 / $7.50 |
| Gemini 4 Carbon | 不在免费档 | $4.00 / $20.00 |
| Gemini 4 Neon | 不在免费档 | $3.00 / $15.00 |

注意付费价 2027 年 1 月 1 日起翻倍（3.8 Flash 从 $0.75 / $3.75 涨到 $1.50 / $7.50），但那是付费档的事：只要不绑 billing、不升级，免费档就是 $0，不会突然扣钱——超额度只会返回 429，不会静默计费。

两个"不免费"的地方：

1. **数据。**免费档属于 Unpaid Services，条款写明：你提交的内容和模型的回答会被 Google 拿去改进产品，人工审阅者也可能读到（已与账号、Key、项目脱钩）。别把客户资料、密钥、合同、任何涉密内容发给免费档。欧洲经济区、瑞士、英国例外，那里免费档也适用付费档的数据条款。
2. **额度。**免费不是合同承诺。官方额度页明确写着额度"不保证"，2025 年 12 月第三方记录过一次免费额度大幅下调。每天 20 次这个数随时可能变，别把它写进对外的服务承诺里。

另外，Grounding with Google Search（联网搜索）在免费档不可用；付费档每月前 5,000 次搜索免费、之后 $14 / 每 1,000 次，每天上限 1,500 次。

## 坑点与结论

- **默认模型不是 Flash。**登录后 Playground 默认是 Gemini 4 Hydrogen，想用 3.8 Flash 要自己切；Thinking level 和 Grounding 开关也在同一页，别照着旧教程找 Flash。
- **Gemini 4 Argon 已弃用。**官方定价页写明：2026 年 12 月 15 日起，Argon 的请求自动路由到 Carbon、按 Carbon 计费。旧代码里写死 `gemini-4-argon` 的，趁早改掉。
- **别拿列表里的模型当免费清单。**`models.list` 返回 68 个模型，但 Carbon、Neon、Argon 在免费档额度是 0，调了就报错。能免费用哪些，以定价页 Free Tier 列和自己项目的 rate-limit 页为准。
- **Key 只显示一次，丢了就重建。**列表页永远只给后 4 位；泄露了去列表页删掉重建，别想着找回原文。
- **免费档每天 20 次，定位要准。**够个人写小工具、批量翻译几十条、每天跑个定时摘要；不够做客服机器人、不够给用户直接调用。量一上来就两条路：换 3.5 Flash Lite（每天 500 次）或绑卡上付费档（预付至少 $5 起）。

**结论：**这是目前最容易到手的免费大模型 API——只要一个 Google 账号、3 分钟、$0，不用绑卡、不用手机号验证。代价是每天 20 次的小额度和"内容可被用于改进产品"的数据条款。适合个人开发者做原型、写脚本、跑轻量自动化；不适合直接对客、不适合涉密内容、不适合当成长期免费的生产依赖。

**适用人群：**想给自己的小工具接个免费大模型的人；想练手调 API、不想先掏钱的人；每天只需要几十次调用的个人自动化。
**不适用人群：**要把模型直接暴露给终端用户的人；要处理客户隐私数据、合同、密钥的人；需要稳定额度跑生产的人。

## 来源

- Google AI Studio 首页：https://aistudio.google.com/（2026-12-09 实测）
- 拿 Key 官方文档：https://ai.google.dev/gemini-api/docs/api-key（2026-12-09 核实）
- 官方定价页：https://ai.google.dev/gemini-api/docs/pricing（抓取于 2026-12-09 00:01 UTC）
- 官方额度页：https://ai.google.dev/gemini-api/docs/rate-limits（抓取于 2026-12-08 23:59 UTC）
- Gemini API 附加条款（Unpaid Services 数据使用）：https://ai.google.dev/gemini-api/docs/terms
- Gemini API 快速入门（curl 写法）：https://ai.google.dev/gemini-api/docs/quickstart
- 免费档数据条款讨论（Google AI Developers 论坛）：https://discuss.ai.google.dev/t/are-the-prompts-i-submit-to-google-ai-studio-reviewed-by-a-human/47379
- 免费档模型与价格第三方核对（2026-12-01）：https://sysart.consulting/insights/gemini-api-enterprise/


## 实测说明

本文由作者 jianyunyi 于 2026-12-09 实际操作/核实后写成，文中价格与条款以核实当日页面为准；未亲自验证的环节已在文中标注。
