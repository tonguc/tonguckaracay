import { NextRequest, NextResponse } from 'next/server';
import { SQUAD_COOKIE, isSquadToken } from '@/lib/squad-session';

export async function POST(req: NextRequest) {
  // Every call is billed, so the login is checked here, not only on the page.
  if (!isSquadToken(req.cookies.get(SQUAD_COOKIE)?.value, process.env.SQUAD_PASSWORD)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { messages, systemPrompt } = await req.json();

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-5-5',
        max_tokens: 600,
        system: systemPrompt,
        messages,
      }),
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'API error' }, { status: 500 });
  }
}
