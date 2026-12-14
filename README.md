# 天气

一个用现有 Next.js 网站框架改出来的天气应用。可以搜索地点，查看当前天气、未来 24 小时和未来 7 天。

数据来自 [Open-Meteo](https://open-meteo.com/) 的公开接口，不需要 API key。

## 如何运行

需要 Node.js 20+ 和 pnpm。

```bash
pnpm install
pnpm dev
```

浏览器打开 http://localhost:3000 。`/` 会进入简体中文首页 `/zh`。英文在 `/en`，页头有语言切换。


## 功能

- 搜索城市或地区，并打开该地点的页面
- 当前天气：气温、体感、天气现象、湿度、风速、降水、气压、云量
- 从当前时刻起的未来 24 小时
- 未来 7 天的最高/最低气温和降水
- 空状态、无结果、加载、错误和重试
- 简体中文与英文，手机和桌面布局
- 温度固定为摄氏度

首页在还没输入时是空状态，并给出台北、东京、伦敦、纽约四个入口。这不是“保存的城市”，只是写在代码里的示例链接。

不做浏览器定位，不把搜索历史写入本地存储，也没有华氏度切换。

## 架构

沿用框架的分层，而不是把请求写在组件里。

| 目录 | 职责 |
| --- | --- |
| `src/app/[locale]` | App Router 页面、布局、Open Graph 图 |
| `src/view` | 页面级组合：首页、地点页 |
| `src/components` | 搜索、天气展示、空态/错误面板、页头 |
| `src/request` | Open-Meteo 的地理编码和预报接口 |
| `src/services` | Axios 实例；主题 cookie 的 server action |
| `src/query` | TanStack Query 的客户端、预取和注水 |
| `src/store` | Zustand，只保存搜索框里的文字 |
| `src/i18n` | next-intl 路由和 `zh` / `en` 文案 |
| `src/constants` | 站点地址、接口地址、示例地点、SEO 组装 |

远程数据走 TanStack Query：搜索在客户端请求，地点页在服务端预取预报再注水，失败时组件里可以重试。搜索框文字用 Zustand，是因为首页和地点页的页头要共用同一次输入，又不该把这份 UI 状态放进服务端缓存。

地点页的 URL 是 `/{locale}/place/{id}`。`id` 是 Open-Meteo 地理编码的数字 id，例如 `/zh/place/1668341` 是台北。id 稳定，也不用把经纬度放进路径。

## 从框架留下的部分

- Next.js 15 App Router、TypeScript、`@/*` 指向 `src`
- `src/app/[locale]`、`src/middleware.ts`，语言前缀始终存在（`/zh`、`/en`）
- `src/i18n` 的 routing / request / messages 结构
- `src/request` 与 `src/services` 分开：服务层是 HTTP 客户端，request 层是具体接口
- Provider：next-intl、HeroUI、next-themes、TanStack Query
- Tailwind、PostCSS、Biome
- SEO 做法：按语言的 title / description、`sitemap.ts`、`robots.ts`、Open Graph 图、hreflang

默认语言从框架的 `en` 改成了 `zh`。关闭了浏览器语言探测，所以访问 `/` 一定会到简体中文，而不是跟着系统语言走。英文只能通过页头切换，或直接打开 `/en`。


## SEO

首页和地点页都有各自语言的标题和描述，以及 canonical、`zh-CN` / `en` / `x-default` hreflang、Open Graph 和 Twitter 卡片。`x-default` 指向中文 URL。

`sitemap.xml` 包含两种语言的首页，以及四个示例地点。任意合法地点 id 的页面也可以被索引，但不放进 sitemap：Open-Meteo 没有可枚举的全部地点，构建时也不应该去抓一份城市目录。

`robots.txt` 允许抓取，并指向 sitemap。规范域名是占位符 `https://example.com`，不是一个已部署的生产域名。

地点页在服务端渲染预报，HTML 里有天气内容，并带有 schema.org `Place` 数据。无效 id 返回 404。

next-intl 默认还会在响应头里写一套 alternate link，语言代码是路由里的 `zh`，`x-default` 指向没有语言前缀的 `/`。这里关掉了这套响应头（`alternateLinks: false`），改由 Metadata API 输出 `zh-CN` 和指向 `/zh` 的 `x-default`，避免两套 hreflang 互相打架。

## 取舍

- **状态拆分。** 预报和搜索结果是服务端状态，用 Query 的缓存、加载和错误。搜索词是跨组件的 UI 状态，用 Zustand，并且不持久化。
- **地点用数字 id。** 比经纬度路径好读，也比城市名 slug 少处理重名。代价是 URL 本身看不出城市名，名称放在页面标题里。
- **只索引示例地点。** sitemap 保持静态、可预期。其他地点仍然有可索引的 URL 和 metadata。
- **摄氏度、公里/小时、毫米。** 作业不要求单位切换，少一个全局状态。
- **首页按语言静态生成，地点页按请求渲染。** 首页没有实时数据。地点页每次读取预报，避免把过期气温做成静态页。
- **时间用接口返回的本地时间字符串。** Open-Meteo 在指定 `timezone` 后给出的是地点当地时间。不把这个字符串再交给 `Date` 解析，否则会按访问者所在时区平移。
- **少量搜索别名。** 地理编码对「北京」「东京」可以直接匹配，但「台北」要写成「台北市」，「纽约」要写成传统汉字或英文。`src/constants/searchAliases.ts` 只补这几个精确查询，不是一套翻译表。

## 限制

- 预报和地名以 Open-Meteo 为准。中文地名有时和简体写法不一致，例如结果里可能出现「臺北市」或「东京」的日文汉字。
- 没有覆盖全部中文别名。搜不到时可以换一种写法，或用英文。
- 没有定位、收藏、单位切换、天气预警或历史天气。
- 示例域名 `https://example.com` 上没有部署这个应用。Open Graph 图片的绝对地址在未设置 `NEXT_PUBLIC_SITE_URL` 时也指向该占位符。
- 地理编码 id 若已失效，页面是 404，不会猜测用户想找的城市。
