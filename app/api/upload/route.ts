import { NextResponse } from 'next/server';
import { ensureUploadsDir, uploadsDir, safeName } from '@/lib/storage';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(req: Request) {
    await ensureUploadsDir();

    const form = await req.formData();
    const files = form.getAll('files') as File[];

    const saved: any[] = [];
    for (const f of files) {
        const arr = await f.arrayBuffer();
        const buf = Buffer.from(arr);
        const name = safeName(f.name);
        const p = path.join(uploadsDir, name);
        await fs.writeFile(p, buf);
        const stat = await fs.stat(p);
        saved.push({ name, size: stat.size, mtime: stat.mtimeMs });
    }

    return NextResponse.json({ ok: true, saved });
}
