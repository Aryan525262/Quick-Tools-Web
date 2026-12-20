"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { ArrowDown, ArrowUp, Download, FileText, Trash2, UploadCloud } from "lucide-react";

export default function PdfMergerClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [merging, setMerging] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files).filter(
      (f) => f.type === "application/pdf"
    );
    setFiles((prev) => [...prev, ...selected]);
    setError(null);
  };

  const moveFile = (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= files.length) return;
    const updated = [...files];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    setFiles(updated);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError("Please select at least 2 PDF files to merge.");
      return;
    }

    setMerging(true);
    setError(null);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedBytes = await mergedPdf.save();
      const blob = new Blob([new Uint8Array(mergedBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `merged-document-${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Failed to merge one of the PDFs. Ensure none of the files are password-protected or corrupted.");
    } finally {
      setMerging(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* File Dropzone */}
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 px-6 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50/70">
        <UploadCloud className="h-10 w-10 text-indigo-600" />
        <span className="mt-3 text-sm font-semibold text-slate-800">
          Click to select multiple PDF files
        </span>
        <span className="mt-1 text-xs text-slate-500">
          100% browser-based merging — ideal for bank statements, resumes, and ID proofs
        </span>
        <input
          type="file"
          accept="application/pdf"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </label>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Selected PDF Queue */}
      {files.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Files to Merge ({files.length}) — Use arrows to reorder
            </h3>
            <button
              onClick={() => setFiles([])}
              className="text-xs font-medium text-rose-600 hover:underline"
            >
              Clear All
            </button>
          </div>

          <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50">
            {files.map((file, idx) => (
              <li
                key={`${file.name}-${idx}`}
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <FileText className="h-4 w-4 shrink-0 text-indigo-600" />
                  <span className="truncate font-medium text-slate-800">{file.name}</span>
                  <span className="shrink-0 text-xs text-slate-400">
                    ({(file.size / 1024).toFixed(0)} KB)
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => moveFile(idx, -1)}
                    disabled={idx === 0}
                    className="rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => moveFile(idx, 1)}
                    disabled={idx === files.length - 1}
                    className="rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => removeFile(idx)}
                    className="rounded p-1 text-rose-600 hover:bg-rose-100"
                    title="Remove file"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <button
            onClick={handleMerge}
            disabled={merging || files.length < 2}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {merging ? "Merging PDFs in Browser..." : `Merge ${files.length} PDFs & Download`}
          </button>
        </div>
      )}
    </div>
  );
}