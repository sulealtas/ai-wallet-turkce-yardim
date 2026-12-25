// The chat's one tool. It runs in the page, so the site needs no server: any static host can serve it.

import type { ToolSource } from '@tensorpass/aiconnect';
import { ARTICLES } from './articles.ts';
import { searchArticles } from './search.ts';

export const SEARCH_HELP = 'yardimda_ara';

export const helpTools: ToolSource = {
  listTools: async () => [{
    name: SEARCH_HELP,
    description: 'Search the Turkish help articles about AI Wallet and the TensorPass app. Write the query in Turkish. '
      + 'It returns up to 3 articles, or the list of titles when none matches.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', description: 'The problem or the topic, in a few Turkish words.' } },
      required: ['query'],
    },
    annotations: { readOnlyHint: true },
  }],
  callTool: async (name, args) => {
    if (name !== SEARCH_HELP) {
      throw new Error(`Unknown tool ${name}`);
    }
    const found = searchArticles(typeof args.query === 'string' ? args.query : '');
    return JSON.stringify(found.length > 0
      ? found.map(({ title, body }) => ({ title, body }))
      : { found: 0, titles: ARTICLES.map(({ title }) => title) });
  },
};
