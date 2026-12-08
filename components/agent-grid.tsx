import Link from 'next/link';
import agents from '@/data/agents.json';

type Agent = (typeof agents)[number];

export function AgentGrid({ division }: { division: string }) {
  const list = (agents as Agent[]).filter((agent) => agent.division === division);

  return (
    <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((agent) => (
        <Link
          key={agent.slug}
          href={agent.url}
          className="group flex flex-col rounded-xl border border-fd-border bg-fd-card p-4 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-xl leading-none">{agent.emoji}</span>
            <div className="min-w-0">
              <p className="font-medium text-fd-foreground">{agent.zhName}</p>
              <p className="mt-0.5 truncate text-xs text-fd-muted-foreground">{agent.name}</p>
            </div>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-fd-muted-foreground">
            {agent.description}
          </p>
        </Link>
      ))}
    </div>
  );
}
