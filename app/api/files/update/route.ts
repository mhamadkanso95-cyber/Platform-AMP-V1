import { NextResponse } from 'next/server';
import { uploadsDir } from '@/lib/storage';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(req: Request) {
    const body = await req.json().catch(() => null);
    const { name, content } = body || {};
    if (!name || typeof content !== 'string') {
        return NextResponse.json({ ok: false, error: 'name + content required' }, { status: 400 });
    }
    const p = path.join(uploadsDir, name);
    await fs.writeFile(p, content, 'utf8');
    return NextResponse.json({ ok: true });
}
