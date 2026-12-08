# The Agency · agency-agents-cn

[The Agency](https://github.com/msitarzewski/agency-agents) 的文档站点，使用 Fumadocs、Next.js 与 pnpm 构建，包含落地页与按部门组织的 Agent 名册。

- 站点：https://agency.ndjp.net
- 上游仓库：[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)
- 当前收录：283 个 Agent，18 个部门，17 种工具集成

## 内容结构

```text
app/
  (home)/            落地页
  docs/              文档布局与页面
components/          落地页、Agent 网格、工具表格等组件
content/docs/
  index.mdx          文档总览
  quickstart.mdx     安装方式
  integrations.mdx   工具集成
  roster/            按部门生成的 Agent 页面
data/
  agents.json        生成的 Agent 目录
  divisions.json     部门元数据
  divisions-zh.json  部门中文名称与简介
  tools.json         工具元数据
  agents-zh-*.json   Agent 中文名称与描述
scripts/
  sync-upstream.mjs  从上游仓库同步内容
```

## 本地开发

```bash
pnpm install
pnpm dev
```

站点默认运行在 `http://localhost:3000`。

## 构建

```bash
pnpm build
```

构建使用 Next.js 静态导出，产物位于 `out/`。`public/CNAME` 与 `public/.nojekyll` 会一并复制到产物中，确保自定义域名与静态资源正常工作。

## 部署

仓库包含 GitHub Pages 工作流 `.github/workflows/deploy.yml`。推送到 `main` 分支后会自动构建并部署 `out/` 目录。自定义域名 `agency.ndjp.net` 由 `public/CNAME` 与仓库 Pages 设置共同维护。

## 同步上游内容

上游 Agent 有更新时，克隆最新仓库并运行同步脚本：

```bash
node scripts/sync-upstream.mjs ../upstream-agency-agents
```

脚本会更新 `content/docs/roster/` 与 `data/agents.json`。生成内容会提交到仓库，因此构建时不需要上游仓库。

## 文案约定

- 统一使用英文单词 **Agent**。
- 链接文案保持简洁，不使用箭头符号。
- Agent 名称使用中文译名，并在页面中保留英文原名。

## 许可证

内容与代码遵循 [MIT License](./LICENSE)。
