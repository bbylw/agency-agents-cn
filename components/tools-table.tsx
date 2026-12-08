import tools from '@/data/tools.json';

type Tool = {
  label: string;
  short: string;
  format: string;
  installKind: 'per-agent' | 'roster' | 'plugin' | string;
  order: number;
  scope: { user: boolean; project: boolean };
};

const installKindLabel: Record<string, string> = {
  'per-agent': '逐个 Agent',
  roster: '整份名册',
  plugin: '插件',
};

export function ToolsTable() {
  const entries = Object.entries(tools.tools as Record<string, Tool>).sort(
    ([, a], [, b]) => a.order - b.order,
  );

  return (
    <div className="not-prose my-6 overflow-auto rounded-xl border border-fd-border">
      <table className="w-full text-sm">
        <thead className="bg-fd-muted text-left text-fd-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">工具</th>
            <th className="px-4 py-3 font-medium">安装方式</th>
            <th className="px-4 py-3 font-medium">作用范围</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([key, tool]) => {
            const scope = [tool.scope.user ? '用户级' : null, tool.scope.project ? '项目级' : null]
              .filter(Boolean)
              .join(' / ');

            return (
              <tr key={key} className="border-t border-fd-border">
                <td className="px-4 py-3 font-medium text-fd-foreground">{tool.label}</td>
                <td className="px-4 py-3 text-fd-muted-foreground">
                  {installKindLabel[tool.installKind] || tool.installKind}
                </td>
                <td className="px-4 py-3 text-fd-muted-foreground">{scope || '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
