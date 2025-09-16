import { NextResponse } from 'next/server';
import { ensureUploadsDir, uploadsDir } from '@/lib/storage';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET() {
    await ensureUploadsDir();
    const names = await fs.readdir(uploadsDir);
    const rows = await Promise.all(names.map(async (name) => {
        const p = path.join(uploadsDir, name);
        const st = await fs.stat(p);
        return { name, size: st.size, mtime: st.mtimeMs };
    }));
    // newest first
    rows.sort((a, b) => b.mtime - a.mtime);
    return NextResponse.json({ files: rows });
}

export async function DELETE(req: Request) {
    await ensureUploadsDir();
    const { searchParams } = new URL(req.url);
    const name = searchParams.get('name');
    if (!name) return NextResponse.json({ ok: false, error: 'name required' }, { status: 400 });
    const p = path.join(uploadsDir, name);
    await fs.unlink(p);
    return NextResponse.json({ ok: true });
}

export async function POST(req: Request) {
    // simple rename: { from, to }
    const body = await req.json().catch(() => null);
    if (!body?.from || !body?.to) return NextResponse.json({ ok: false, error: 'from/to required' }, { status: 400 });
    await ensureUploadsDir();
    await fs.rename(path.join(uploadsDir, body.from), path.join(uploadsDir, body.to));
    return NextResponse.json({ ok: true });
}
