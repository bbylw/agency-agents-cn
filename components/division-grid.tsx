import Link from 'next/link';
import divisions from '@/data/divisions.json';
import divisionsZh from '@/data/divisions-zh.json';
import agents from '@/data/agents.json';
import { DivisionIcon } from './division-icon';

export function DivisionGrid() {
  const entries = Object.entries(divisions.divisions) as [string, { label: string; icon: string; color: string }][];

  return (
    <div className="not-prose my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(([key, info]) => {
        const zh = (divisionsZh as Record<string, { label: string; description: string }>)[key];
        const count = (agents as { division: string }[]).filter((agent) => agent.division === key).length;

        return (
          <Link
            key={key}
            href={`/docs/roster/${key}`}
            className="group flex flex-col rounded-xl border border-fd-border bg-fd-card p-5 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex size-9 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${info.color}1a`, color: info.color }}
              >
                <DivisionIcon icon={info.icon} className="size-5" />
              </span>
              <div>
                <p className="font-medium text-fd-foreground">{zh?.label || info.label}</p>
                <p className="text-xs text-fd-muted-foreground">{count} 个 Agent</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">{zh?.description}</p>
          </Link>
        );
      })}
    </div>
  );
}
