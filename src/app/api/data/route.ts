// Simple in-memory cache
let cache: any = null;
let lastFetch = 0;

export async function GET() {
  const now = Date.now();
  if (cache && now - lastFetch < 60000) {
    return new Response(JSON.stringify(cache), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  }
  // Simulate expensive data fetch
  const data = { message: 'Hello from API!', time: new Date().toISOString() };
  cache = data;
  lastFetch = now;
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
    },
  });
} 