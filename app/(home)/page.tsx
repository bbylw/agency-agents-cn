import Link from 'next/link';
import { Sparkles, Target, Zap } from 'lucide-react';
import agents from '@/data/agents.json';
import divisions from '@/data/divisions.json';
import tools from '@/data/tools.json';
import { DivisionGrid } from '@/components/division-grid';

const stats = [
  { label: 'Agent', value: agents.length },
  { label: '部门', value: Object.keys(divisions.divisions).length },
  { label: '工具集成', value: Object.keys(tools.tools).length },
  { label: '开源许可', value: 'MIT' },
];

const principles = [
  {
    icon: Target,
    title: '深度专长',
    description: '每个 Agent 都围绕具体领域打造，而不是通用提示词模板。',
  },
  {
    icon: Sparkles,
    title: '个性驱动',
    description: '独特的声音、沟通方式与工作方法，让协作更像真实的团队。',
  },
  {
    icon: Zap,
    title: '交付导向',
    description: '真实代码、可复用流程与可衡量的结果，而不是空泛建议。',
  },
];

const steps = [
  {
    title: '安装桌面应用',
    description: '在 macOS、Linux 或 Windows 上浏览完整名册，一键安装到常用工具。',
    code: 'brew install --cask msitarzewski/agency-agents/agency-agents',
  },
  {
    title: '接入 Claude Code',
    description: '克隆仓库后运行安装脚本，把全部 Agent 安装到 Claude Code 目录。',
    code: './scripts/install.sh --tool claude-code',
  },
  {
    title: '选择你的工具',
    description: 'Cursor、Codex、Gemini CLI、OpenCode、Qwen、Windsurf 等均可直接安装。',
    code: './scripts/install.sh --tool cursor',
  },
];

export default function HomePage() {
  const toolLabels = Object.values(tools.tools as Record<string, { label: string }>).map(
    (tool) => tool.label,
  );

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden border-b border-fd-border">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(99,102,241,0.18),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(127,127,127,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(127,127,127,0.08)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]" />

        <div className="mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card/60 px-3 py-1 text-sm text-fd-muted-foreground backdrop-blur">
            <Sparkles className="size-3.5 text-fd-primary" />
            AI 专家团队 · {agents.length} 个 Agent
          </span>

          <h1 className="mt-6 bg-gradient-to-br from-fd-foreground via-fd-foreground to-fd-primary bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl">
            The Agency
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
            一个完整的 AI 团队，随时加入你的工作流。从前端工程到增长营销，每个 Agent
            都有明确的个性、流程与交付标准。
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/docs/quickstart"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-fd-primary px-6 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              快速开始
            </Link>
            <Link
              href="/docs/roster"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-fd-border bg-fd-card px-6 font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              浏览 Agent 名册
            </Link>
          </div>

          <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-fd-border bg-fd-card/60 px-4 py-5 backdrop-blur"
              >
                <dd className="text-2xl font-semibold text-fd-foreground">{stat.value}</dd>
                <dt className="mt-1 text-xs text-fd-muted-foreground">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-fd-foreground sm:text-3xl">
              按部门找到合适的 Agent
            </h2>
            <p className="mt-2 text-fd-muted-foreground">
              18 个部门覆盖产品、工程、设计、营销、安全与更多领域。
            </p>
          </div>
          <Link href="/docs/roster" className="text-sm font-medium text-fd-primary hover:underline">
            查看完整名册
          </Link>
        </div>
        <DivisionGrid />
      </section>

      <section className="border-y border-fd-border bg-fd-muted/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl font-semibold text-fd-foreground sm:text-3xl">
              为真实工作打造的 Agent
            </h2>
            <p className="mt-2 text-fd-muted-foreground">
              不是提示词收藏，而是一支可以按需调用的专业团队。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {principles.map((item) => (
              <div key={item.title} className="rounded-xl border border-fd-border bg-fd-card p-6">
                <item.icon className="size-6 text-fd-primary" />
                <h3 className="mt-4 font-semibold text-fd-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-semibold text-fd-foreground sm:text-3xl">
            三步开始使用
          </h2>
          <p className="mt-2 text-fd-muted-foreground">
            选择桌面应用或命令行脚本，几分钟内完成安装。
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col rounded-xl border border-fd-border bg-fd-card p-6">
              <span className="flex size-8 items-center justify-center rounded-lg bg-fd-primary/10 text-sm font-semibold text-fd-primary">
                {index + 1}
              </span>
              <h3 className="mt-4 font-semibold text-fd-foreground">{step.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
                {step.description}
              </p>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-fd-muted px-3 py-2 text-xs text-fd-foreground">
                <code>{step.code}</code>
              </pre>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/docs/quickstart"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-fd-border bg-fd-card px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            查看完整安装指南
          </Link>
        </div>
      </section>

      <section className="border-t border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-fd-foreground sm:text-3xl">
                适配你常用的工具
              </h2>
              <p className="mt-2 text-fd-muted-foreground">
                同一份 Agent 名册，可安装到 {Object.keys(tools.tools).length} 种开发工具。
              </p>
            </div>
            <Link
              href="/docs/integrations"
              className="text-sm font-medium text-fd-primary hover:underline"
            >
              查看工具集成
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {toolLabels.map((label) => (
              <span
                key={label}
                className="rounded-lg border border-fd-border bg-fd-card px-3 py-1.5 text-sm text-fd-muted-foreground"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-fd-border bg-gradient-to-br from-fd-card to-fd-muted/60 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-semibold text-fd-foreground">准备组建你的 AI 团队了吗？</h2>
              <p className="mt-2 text-fd-muted-foreground">阅读指南，或者直接浏览名册挑选第一个 Agent。</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                阅读文档
              </Link>
              <Link
                href="/docs/roster"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-fd-border bg-fd-card px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
              >
                浏览 Agent 名册
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-fd-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-fd-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>The Agency · AI 专家团队</p>
          <div className="flex items-center gap-5">
            <Link href="/docs" className="hover:text-fd-foreground">
              文档
            </Link>
            <a
              href="https://github.com/msitarzewski/agency-agents"
              className="hover:text-fd-foreground"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://github.com/msitarzewski/agency-agents/blob/main/LICENSE"
              className="hover:text-fd-foreground"
              target="_blank"
              rel="noreferrer"
            >
              MIT 许可证
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
