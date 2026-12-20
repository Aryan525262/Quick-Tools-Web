"use client";

import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download } from "lucide-react";

export default function QrGeneratorClient() {
  const [value, setValue] = useState("https://quicktools.dev");
  const [fgColor, setFgColor] = useState("#0f172a");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState(240);
  const qrRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `qrcode-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      {/* Controls */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Destination URL or Text
          </label>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="https://example.com"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Foreground Color
            </label>
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="mt-1.5 h-10 w-full cursor-pointer rounded border border-slate-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Background Color
            </label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="mt-1.5 h-10 w-full cursor-pointer rounded border border-slate-300"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Resolution: <span className="text-indigo-600">{size} × {size} px</span>
          </label>
          <input
            type="range"
            min={160}
            max={512}
            step={16}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-600"
          />
        </div>
      </div>

      {/* Live Preview & Export */}
      <div className="flex flex-col items-center justify-center space-y-5 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <div
          ref={qrRef}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
        >
          <QRCodeCanvas
            value={value || "https://quicktools.dev"}
            size={size}
            fgColor={fgColor}
            bgColor={bgColor}
            level="H"
          />
        </div>

        <button
          onClick={handleDownload}
          disabled={!value.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
        >
          <Download className="h-4 w-4" /> Download High-Res PNG
        </button>
      </div>
    </div>
  );
}