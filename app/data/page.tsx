'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as XLSX from 'xlsx';

type FileRow = { name: string; size: number; mtime: number };

const ACCEPT = [
  '.csv', '.xlsx', '.xls', '.pdf', '.pptx', '.docx', '.png', '.jpg', '.jpeg', '.webp'
].join(',');

export default function DataHubPage() {
  const [files, setFiles] = useState<FileRow[]>([]);
  const [drag, setDrag] = useState(false);
  const [previewName, setPreviewName] = useState<string | null>(null);
  const [previewKind, setPreviewKind] = useState<'table' | 'image' | 'pdf' | 'binary' | null>(null);
  const [table, setTable] = useState<string[][]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  async function refresh() {
    const res = await fetch('/api/files', { cache: 'no-store' });
    const json = await res.json();
    setFiles(json.files || []);
  }
  useEffect(() => { refresh(); }, []);

  async function handleUpload(list: FileList | null) {
    if (!list || !list.length) return;
    const fd = new FormData();
    Array.from(list).forEach(f => fd.append('files', f));
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    if (!res.ok) alert('Upload failed');
    await refresh();
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault(); e.stopPropagation();
    setDrag(false);
    handleUpload(e.dataTransfer.files);
  }

  async function del(name: string) {
    if (!confirm(`Delete "${name}"?`)) return;
    await fetch(`/api/files?name=${encodeURIComponent(name)}`, { method: 'DELETE' });
    if (previewName === name) { setPreviewName(null); setTable([]); }
    await refresh();
  }

  async function rename(from: string) {
    const to = prompt('New name:', from) || '';
    if (!to || to === from) return;
    const res = await fetch('/api/files', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to }) });
    if (!res.ok) alert('Rename failed');
    await refresh();
  }

  async function openPreview(name: string) {
    setPreviewName(name);
    const ext = name.split('.').pop()?.toLowerCase();
    const url = `/api/files/raw?name=${encodeURIComponent(name)}`;

    if (ext === 'csv' || ext === 'xlsx' || ext === 'xls') {
      const ab = await (await fetch(url)).arrayBuffer();
      const wb = XLSX.read(new Uint8Array(ab), { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data: any[][] = XLSX.utils.sheet_to_json(ws, { header: 1 });
      setTable(data.slice(0, 50).map(row => row.map(v => v ?? '')));
      setPreviewKind('table');
    } else if (ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'webp') {
      setPreviewKind('image');
    } else if (ext === 'pdf') {
      setPreviewKind('pdf');
    } else {
      setPreviewKind('binary');
    }
  }

  async function saveCsv() {
    if (!previewName || previewKind !== 'table') return;
    // build CSV
    const csv = table.map(row => row.map(cell => {
      const s = String(cell ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(',')).join('\n');

    const res = await fetch('/api/files/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: previewName, content: csv })
    });
    if (!res.ok) alert('Save failed');
    await refresh();
  }

  // Folder sync (experimental – Chromium based browsers)
  async function syncFolder() {
    // @ts-ignore
    if (!window.showDirectoryPicker) {
      alert('Folder sync needs a Chromium browser (Edge/Chrome).');
      return;
    }
    // @ts-ignore
    const dir: FileSystemDirectoryHandle = await window.showDirectoryPicker();
    const allowed = new Set(ACCEPT.replace(/\s/g, '').split(',').map(x => x.toLowerCase()));
    const uploads: File[] = [];

    // traverse 1 level
    // @ts-ignore
    for await (const [name, handle] of dir.entries()) {
      // @ts-ignore
      if (handle.kind === 'file') {
        const ext = '.' + name.split('.').pop()?.toLowerCase();
        if (!allowed.has(ext)) continue;
        // @ts-ignore
        const file = await handle.getFile();
        uploads.push(file);
      }
    }
    if (!uploads.length) { alert('No supported files found.'); return; }
    const fd = new FormData();
    uploads.forEach(f => fd.append('files', f));
    await fetch('/api/upload', { method: 'POST', body: fd });
    await refresh();
  }

  const human = (n: number) => {
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
    return `${(n / 1024 / 1024 / 1024).toFixed(1)} GB`;
  };

  return (
    <div className="grid">
      <div className="section-title" style={{ gridColumn: '1 / -1' }}>Data Hub</div>

      {/* Upload / Actions */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className={`dropzone ${drag ? 'drag' : ''}`}
          onDragOver={e => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}>
          <div>
            <div style={{ fontWeight: 800 }}>Upload → Stage → Preview → Publish</div>
            <div style={{ opacity: .8, marginTop: 6 }}>
              Drag & drop or use “Choose files”. Supported: CSV, XLSX, PDF, PPTX, DOCX, images.
            </div>
          </div>
          <div className="actions">
            <input ref={inputRef} type="file" accept={ACCEPT} multiple hidden
              onChange={e => handleUpload(e.target.files)} />
            <button className="primary" onClick={() => inputRef.current?.click()}>Choose files</button>
            <button onClick={refresh}>Refresh</button>
            <button onClick={syncFolder} title="Experimental: read a local folder and ingest files">Connect folder</button>
          </div>
        </div>
      </div>

      {/* File list */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="kpi"><h3>Staged files</h3><span className={files.length ? 'badge-ok' : 'badge-warn'}>{files.length ? 'Ready' : 'Empty'}</span></div>
        {files.length === 0 ? (
          <div style={{ opacity: .7 }}>No files yet.</div>
        ) : (
          <div className="filegrid" style={{ rowGap: 10, marginTop: 12 }}>
            <strong>Name</strong><strong>Size</strong><strong>Modified</strong><span></span>
            {files.map(f => (
              <>
                <a key={f.name + 'a'} href="#" onClick={e => { e.preventDefault(); openPreview(f.name); }}>
                  {f.name}
                </a>
                <div key={f.name + 'b'}>{human(f.size)}</div>
                <div key={f.name + 'c'}>{new Date(f.mtime).toLocaleString()}</div>
                <div key={f.name + 'd'} className="actions">
                  <button onClick={() => openPreview(f.name)}>Preview</button>
                  <button onClick={() => rename(f.name)}>Rename</button>
                  <a className="actions" href={`/api/files/raw?name=${encodeURIComponent(f.name)}`} target="_blank" rel="noreferrer">
                    <button>Open</button>
                  </a>
                  <button onClick={() => del(f.name)}>Delete</button>
                </div>
              </>
            ))}
          </div>
        )}
      </div>

      {/* Preview/Editor */}
      {previewName && (
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="kpi">
            <h3>Preview: {previewName}</h3>
          </div>

          {previewKind === 'table' && (
            <>
              <div className="tablewrap">
                <table>
                  <thead>
                    <tr>{(table[0] || []).map((_, i) => (<th key={i}>Col {i + 1}</th>))}</tr>
                  </thead>
                  <tbody>
                    {table.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>
                            <input
                              value={cell}
                              onChange={e => {
                                const next = table.map(r => r.slice());
                                next[r][c] = e.target.value;
                                setTable(next);
                              }}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="actions" style={{ marginTop: 10 }}>
                <button className="primary" onClick={saveCsv}>Save CSV</button>
              </div>
            </>
          )}

          {previewKind === 'image' && (
            <img src={`/api/files/raw?name=${encodeURIComponent(previewName)}`}
              alt={previewName} style={{ maxWidth: '100%', borderRadius: 12 }} />
          )}

          {previewKind === 'pdf' && (
            <iframe
              src={`/api/files/raw?name=${encodeURIComponent(previewName)}`}
              style={{ width: '100%', height: 600, border: 'none', borderRadius: 12 }}
            />
          )}

          {previewKind === 'binary' && (
            <div>
              Preview not supported. <a href={`/api/files/raw?name=${encodeURIComponent(previewName)}`} target="_blank">Open file</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
