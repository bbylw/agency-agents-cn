import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
      url: '/',
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      { type: 'main', text: '指南', url: '/docs' },
      { type: 'main', text: 'Agent 名册', url: '/docs/roster' },
      { type: 'main', text: '工具集成', url: '/docs/integrations' },
    ],
  };
}
