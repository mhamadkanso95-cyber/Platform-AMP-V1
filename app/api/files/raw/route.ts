import { NextResponse } from 'next/server';
import { uploadsDir, contentTypeFor } from '@/lib/storage';
import { promises as fs } from 'fs';
import path from 'path';

export const runtime = 'nodejs'; // ensure Node runtime

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const name = searchParams.get('name');
    if (!name) {
        return NextResponse.json({ ok: false, error: 'name required' }, { status: 400 });
    }

    const p = path.join(uploadsDir, name);
    const buf = await fs.readFile(p);          // Node Buffer
    const u8 = new Uint8Array(buf);           // <-- convert to BodyInit-friendly type
    const type = contentTypeFor(name);

    return new Response(u8, {
        headers: {
            'Content-Type': type,
            'Content-Disposition': `inline; filename="${name}"`,
            'Cache-Control': 'no-store',
        },
    });
}
