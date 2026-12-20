const ALLOWED_ORIGINS = new Set([
  'https://mediazhub.com',
  'https://www.mediazhub.com',
  'https://redesign-immersive-themes.mediaz-website.pages.dev',
  'https://mediaz-website.pages.dev',
  'http://localhost:5173',
  'http://localhost:4173',
])

export function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get('origin') ?? ''
  const allowed =
    ALLOWED_ORIGINS.has(origin) || /^https:\/\/[a-z0-9-]+\.mediaz-website\.pages\.dev$/.test(origin)
  return {
    ...(allowed ? { 'Access-Control-Allow-Origin': origin } : {}),
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
    Vary: 'Origin',
  }
}

export function json(req: Request, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), 'Content-Type': 'application/json' },
  })
}
