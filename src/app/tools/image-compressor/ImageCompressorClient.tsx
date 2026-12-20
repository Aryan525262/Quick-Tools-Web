"use client";

import { useState } from "react";
import imageCompression from "browser-image-compression";
import { Download, Image as ImageIcon, RefreshCw, UploadCloud } from "lucide-react";

export default function ImageCompressorClient() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [compressedFile, setCompressedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [maxSizeMB, setMaxSizeMB] = useState<number>(0.5);
  const [outputFormat, setOutputFormat] = useState<string>("image/webp");
  const [loading, setLoading] = useState<boolean>(false);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  const compressImage = async (file: File, targetMB: number, mimeType: string) => {
    setLoading(true);
    try {
      const options = {
        maxSizeMB: targetMB,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        fileType: mimeType === "original" ? file.type : mimeType,
      };
      const compressed = await imageCompression(file, options);
      setCompressedFile(compressed);
      setPreviewUrl(URL.createObjectURL(compressed));
    } catch (error) {
      console.error("Compression failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOriginalFile(file);
    compressImage(file, maxSizeMB, outputFormat);
  };

  const savingsPercent =
    originalFile && compressedFile
      ? Math.max(0, Math.round(((originalFile.size - compressedFile.size) / originalFile.size) * 100))
      : 0;

  return (
    <div className="space-y-6">
      {/* Settings Bar */}
      <div className="grid gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Target Max File Size: <span className="text-indigo-600">{maxSizeMB} MB ({Math.round(maxSizeMB * 1024)} KB)</span>
          </label>
          <input
            type="range"
            min={0.05}
            max={2}
            step={0.05}
            value={maxSizeMB}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setMaxSizeMB(val);
              if (originalFile) compressImage(originalFile, val, outputFormat);
            }}
            className="mt-2 w-full accent-indigo-600"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Output Format
          </label>
          <select
            value={outputFormat}
            onChange={(e) => {
              const fmt = e.target.value;
              setOutputFormat(fmt);
              if (originalFile) compressImage(originalFile, maxSizeMB, fmt);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
          >
            <option value="image/webp">WebP (Best Compression for Web)</option>
            <option value="image/jpeg">JPEG (Universal Compatibility)</option>
            <option value="image/png">PNG (Lossless / Transparency)</option>
            <option value="original">Keep Original Format</option>
          </select>
        </div>
      </div>

      {/* Dropzone */}
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 px-6 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50/70">
        <UploadCloud className="h-10 w-10 text-indigo-600" />
        <span className="mt-3 text-sm font-semibold text-slate-800">
          Click to select an image (JPG, PNG, WebP)
        </span>
        <span className="mt-1 text-xs text-slate-500">
          Processed locally via WebAssembly/Canvas — zero server upload
        </span>
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {/* Processing Indicator */}
      {loading && (
        <div className="flex items-center justify-center gap-2 py-4 text-sm font-medium text-indigo-600">
          <RefreshCw className="h-4 w-4 animate-spin" /> Compressing image in browser...
        </div>
      )}

      {/* Results Card */}
      {originalFile && compressedFile && !loading && (
        <div className="grid items-center gap-6 rounded-xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-2">
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Compressed preview"
                className="max-h-64 rounded object-contain"
              />
            ) : (
              <ImageIcon className="h-16 w-16 text-slate-300" />
            )}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white p-3 shadow-xs">
                <p className="text-xs text-slate-500">Original Size</p>
                <p className="text-lg font-bold text-slate-800">{formatBytes(originalFile.size)}</p>
              </div>
              <div className="rounded-lg bg-emerald-50 p-3 shadow-xs">
                <p className="text-xs text-emerald-700">Compressed Size (-{savingsPercent}%)</p>
                <p className="text-lg font-bold text-emerald-700">{formatBytes(compressedFile.size)}</p>
              </div>
            </div>

            <a
              href={previewUrl || "#"}
              download={`compressed-${originalFile.name.split(".")[0]}.${
                compressedFile.type.split("/")[1] || "webp"
              }`}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" /> Download Compressed Image
            </a>
          </div>
        </div>
      )}
    </div>
  );
}