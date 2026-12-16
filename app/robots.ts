import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const allowSearch = {
    allow: '/',
    disallow: ['/api/', '/admin/'],
  }
  return {
    rules: [
      { userAgent: '*', ...allowSearch },
      { userAgent: 'Googlebot', ...allowSearch },
      { userAgent: 'Google-Extended', ...allowSearch },
      { userAgent: 'Bingbot', ...allowSearch },
      { userAgent: 'OAI-SearchBot', ...allowSearch },
      { userAgent: 'ChatGPT-User', ...allowSearch },
      { userAgent: 'PerplexityBot', ...allowSearch },
      { userAgent: 'Perplexity-User', ...allowSearch },
      { userAgent: 'ClaudeBot', ...allowSearch },
      { userAgent: 'anthropic-ai', ...allowSearch },
      { userAgent: 'GPTBot', ...allowSearch },
      { userAgent: 'Bytespider', disallow: '/' },
    ],
    sitemap: 'https://www.hooperandsonsconcrete.com/sitemap.xml',
  }
}
