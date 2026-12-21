"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

function toBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary);
}

function fromBase64(input: string): string {
  const binary = atob(input.trim());
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function Base64Tool() {
  const [plain, setPlain] = useState("Hello, Tokentrix");
  const [encoded, setEncoded] = useState("");
  const [error, setError] = useState("");

  const encode = () => {
    try {
      setEncoded(toBase64(plain));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Encoding failed");
    }
  };

  const decode = () => {
    try {
      setPlain(fromBase64(encoded));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? "Invalid Base64 input. Make sure it's a valid Base64 string." : "Decoding failed");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={encode} type="button">Encode →</button>
        <button className="btn btn-secondary" onClick={decode} type="button">← Decode</button>
        <button className="btn btn-ghost" onClick={() => { setPlain(""); setEncoded(""); setError(""); }} type="button">Clear</button>
      </div>
      {error && <p className="text-[13px]" style={{ color: "var(--danger)" }}>{error}</p>}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0" htmlFor="b64-plain">Plain text</label>
            <CopyButton text={plain} />
          </div>
          <textarea id="b64-plain" className="input-base" style={{ minHeight: 280 }} value={plain} onChange={(e) => setPlain(e.target.value)} placeholder="Type or paste text..." />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0" htmlFor="b64-enc">Base64</label>
            <CopyButton text={encoded} />
          </div>
          <textarea id="b64-enc" className="input-base" style={{ minHeight: 280 }} value={encoded} onChange={(e) => setEncoded(e.target.value)} placeholder="Base64 output..." />
        </div>
      </div>
      <p className="text-[11px] text-faint">Uses UTF-8 safe encoding. Base64 is not encryption.</p>
    </div>
  );
}
