/** Yazı şemasındaki `about` / `mentions` adlarının resmi adresleri (sameAs). Listede olmayan ad yalnızca adıyla yazılır. */
const officialUrl: Record<string, string> = {
  'Anthropic': 'https://www.anthropic.com/',
  'ChatGPT': 'https://chatgpt.com/',
  'ChatPlace': 'https://chatplace.io/',
  'Claude': 'https://claude.com/',
  'Gemini': 'https://gemini.google.com/',
  'Google Search Console': 'https://search.google.com/search-console/about',
  'Instagram': 'https://www.instagram.com/',
  'Meta': 'https://www.meta.com/',
  'Metricool': 'https://metricool.com/',
  'Model Context Protocol': 'https://modelcontextprotocol.io/',
  'Nielsen Norman Group': 'https://www.nngroup.com/',
  'OpenAI': 'https://openai.com/',
  'Xiaomi': 'https://www.mi.com/',
  'Xiaomi MiMo': 'https://mimo.mi.com/',
};

export function schemaThing(name: string) {
  const url = officialUrl[name];
  return { '@type': 'Thing', name, ...(url && { sameAs: url }) };
}
