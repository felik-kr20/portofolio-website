import { NextRequest, NextResponse } from 'next/server';
import { recordView, recordClick } from '@/lib/analytics-store';
import { getEnvFromHost } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type } = body;
    const env = getEnvFromHost(req.headers.get('host'));

    if (type === 'view') {
      await recordView(env);
    } else if (type === 'click' && body.target) {
      await recordClick(body.target as 'email' | 'whatsapp' | 'address' | 'instagram' | 'linkedin', env);
    } else {
      return NextResponse.json({ ok: false, error: 'Invalid type or missing target' }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    // Log error lengkap ke server console untuk debugging
    console.error('[/api/track] Error:', err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: err instanceof Error ? err.message : 'Internal error' }, { status: 500 });
  }
}
