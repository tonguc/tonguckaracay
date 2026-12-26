import { NextRequest, NextResponse } from 'next/server';
import { SQUAD_COOKIE, isSquadToken } from '@/lib/squad-session';

type ChatTurn = { role: string; content: string };
type ContentBlock = { type: string; text?: string };

/** Short codes the page turns into a readable message. */
function errorCode(status: number, message: string): string {
  if (/credit balance/i.test(message)) return 'credit';
  if (status === 401 || status === 403) return 'key';
  if (status === 429 || status >= 500) return 'busy';
  return 'failed';
}

export async function POST(req: NextRequest) {
  // Every call is billed, so the login is checked here, not only on the page.
  if (!isSquadToken(req.cookies.get(SQUAD_COOKIE)?.value, process.env.SQUAD_PASSWORD)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { messages, systemPrompt } = await req.json();

    // The API requires the first message to come from the user, but the meeting
    // opens with VEGA's greeting and the page sends only the latest messages.
    const turns: ChatTurn[] = Array.isArray(messages) ? messages : [];
    const firstUser = turns.findIndex((turn) => turn?.role === 'user');
    if (firstUser === -1) return NextResponse.json({ error: 'failed' }, { status: 400 });

    const res = await fetch(`${process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com'}/v1/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-5-5',
        // Thinking is on by default for this model and counts toward the limit.
        max_tokens: 4000,
        output_config: { effort: 'low' },
        system: systemPrompt,
        messages: turns.slice(firstUser),
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      const message = String(data?.error?.message ?? '');
      console.error('[squad] Anthropic error', res.status, data?.error?.type, message);
      return NextResponse.json({ error: errorCode(res.status, message) }, { status: 502 });
    }

    // The answer can start with a thinking block, so pick text blocks by type.
    const blocks: ContentBlock[] = Array.isArray(data.content) ? data.content : [];
    const text = blocks.filter((block) => block.type === 'text').map((block) => block.text ?? '').join('').trim();
    if (!text) {
      console.error('[squad] No text in answer', data.stop_reason);
      return NextResponse.json({ error: 'failed' }, { status: 502 });
    }
    return NextResponse.json({ text });
  } catch (error) {
    console.error('[squad] Request failed', error);
    return NextResponse.json({ error: 'busy' }, { status: 502 });
  }
}
