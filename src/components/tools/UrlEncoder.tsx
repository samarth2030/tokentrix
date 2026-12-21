"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

export function UrlEncoder() {
  const [plain, setPlain] = useState("https://example.com/search?q=hello world&lang=en");
  const [encoded, setEncoded] = useState("");
  const [error, setError] = useState("");

  const encode = () => {
    try {
      setEncoded(encodeURIComponent(plain));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Encoding failed");
    }
  };
  const decode = () => {
    try {
      setPlain(decodeURIComponent(encoded.replace(/\+/g, "%20")));
      setError("");
    } catch {
      setError("Could not decode. The input may contain invalid percent-encoding sequences.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={encode} type="button">Encode component →</button>
        <button className="btn btn-secondary" onClick={decode} type="button">← Decode</button>
        <button className="btn btn-ghost" onClick={() => { setPlain(""); setEncoded(""); setError(""); }} type="button">Clear</button>
      </div>
      {error && <p className="text-[13px]" style={{ color: "var(--danger)" }}>{error}</p>}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0" htmlFor="url-plain">Text / URL</label>
            <CopyButton text={plain} />
          </div>
          <textarea id="url-plain" className="input-base" style={{ minHeight: 260 }} value={plain} onChange={(e) => setPlain(e.target.value)} placeholder="Paste URL or text..." />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0" htmlFor="url-enc">Encoded</label>
            <CopyButton text={encoded} />
          </div>
          <textarea id="url-enc" className="input-base" style={{ minHeight: 260 }} value={encoded} onChange={(e) => setEncoded(e.target.value)} placeholder="Encoded output..." />
        </div>
      </div>
      <p className="text-[11px] text-faint">Uses <code className="kbd">encodeURIComponent</code> / <code className="kbd">decodeURIComponent</code> for safe query parameter encoding.</p>
    </div>
  );
}