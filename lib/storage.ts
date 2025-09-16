import path from 'path';
import { promises as fs } from 'fs';

export const uploadsDir = path.join(process.cwd(), 'uploads');

export async function ensureUploadsDir() {
    await fs.mkdir(uploadsDir, { recursive: true });
}

export function safeName(name: string) {
    return name.replace(/[/\\?%*:|"<>]/g, '-').trim();
}

export function contentTypeFor(name: string) {
    const ext = path.extname(name).toLowerCase();
    switch (ext) {
        case '.csv': return 'text/csv';
        case '.xlsx': return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        case '.xls': return 'application/vnd.ms-excel';
        case '.pdf': return 'application/pdf';
        case '.pptx': return 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
        case '.docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        case '.png': return 'image/png';
        case '.jpg':
        case '.jpeg': return 'image/jpeg';
        case '.webp': return 'image/webp';
        default: return 'application/octet-stream';
    }
}
