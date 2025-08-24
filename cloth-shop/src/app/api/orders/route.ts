import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  // In-memory no-op — echo back a fake order id
  return NextResponse.json({ orderId: `ord_${Math.random().toString(36).slice(2, 10)}` });
}

