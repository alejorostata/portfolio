import { connection, NextResponse } from 'next/server';

// Authenticated GoatCounter Stats API — the same total as the GoatCounter dashboard.
// GoatCounter rate-limits API calls, so all visitors share one result for a minute.
// Failed responses are never cached: while rate-limited, the last good count keeps being served.
const CACHE_SECONDS = 60;
// Without a start date GoatCounter only counts the last 7 days, so the total would keep shrinking.
const TRACKING_STARTED = '2026-08-07T00:00:00Z';
// Added to the tracked visits, so this address and the footer always show the same number.
const VISITOR_OFFSET = 5000;
const STATS_API_URL = `https://alejorostata.goatcounter.com/api/v0/stats/total?start=${TRACKING_STARTED}`;

export async function GET() {
  await connection();

  const token = process.env.GOATCOUNTER_API_TOKEN;

  if (!token) {
    return NextResponse.json({ count: null }, { status: 500 });
  }

  try {
    const res = await fetch(STATS_API_URL, {
      next: { revalidate: CACHE_SECONDS },
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      return NextResponse.json({ count: null }, { status: 502 });
    }

    const data = await res.json();

    // The authenticated API returns { total: number }.
    const count = VISITOR_OFFSET + (typeof data?.total === 'number' ? data.total : 0);

    return NextResponse.json(
      { count },
      {
        headers: {
          'Cache-Control': 'no-cache, no-store, max-age=0, must-revalidate',
        },
      }
    );
  } catch {
    return NextResponse.json({ count: null }, { status: 500 });
  }
}
