"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

function base64UrlDecode(str: string): string {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function decodeJwt(token: string) {
  const parts = token.trim().split(".");
  if (parts.length !== 3) throw new Error("JWT must have 3 parts separated by dots (header.payload.signature).");
  const header = JSON.parse(base64UrlDecode(parts[0]));
  const payload = JSON.parse(base64UrlDecode(parts[1]));
  return { header, payload, signature: parts[2] };
}

type MetaItem = { label: string; value: string };

export function JwtDecoder() {
  const [token, setToken] = useState("");
  const [header, setHeader] = useState("");
  const [payload, setPayload] = useState("");
  const [signature, setSignature] = useState("");
  const [error, setError] = useState("");
  const [meta, setMeta] = useState<MetaItem[]>([]);

  const decode = () => {
    try {
      const decoded = decodeJwt(token);
      const headerStr = JSON.stringify(decoded.header, null, 2);
      const payloadStr = JSON.stringify(decoded.payload, null, 2);
      setHeader(headerStr);
      setPayload(payloadStr);
      setSignature(decoded.signature);
      setError("");

      const items: MetaItem[] = [];
      const p = decoded.payload as Record<string, unknown>;
      const fmt = (ts: number) => new Date(ts * 1000).toUTCString();
      if (typeof p.iat === "number") items.push({ label: "Issued (iat)", value: fmt(p.iat) });
      if (typeof p.exp === "number") items.push({ label: "Expires (exp)", value: fmt(p.exp) });
      if (typeof p.nbf === "number") items.push({ label: "Not before (nbf)", value: fmt(p.nbf) });
      if (typeof p.exp === "number") {
        const nowSec = Math.floor(Date.now() / 1000);
        items.push({ label: "Status", value: nowSec > p.exp ? "Expired" : "Not expired (by exp)" });
      }
      setMeta(items);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JWT");
      setHeader(""); setPayload(""); setSignature(""); setMeta([]);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="label !mb-0" htmlFor="jwt-in">JWT token</label>
          <div className="flex gap-2">
            <button className="btn btn-primary !py-1.5 !px-3 text-[12px]" onClick={decode} type="button">Decode</button>
            <button className="btn btn-ghost text-[12px]" onClick={() => { setToken(""); setHeader(""); setPayload(""); setSignature(""); setError(""); }} type="button">Clear</button>
          </div>
        </div>
        <textarea id="jwt-in" className="input-base" style={{ minHeight: 120 }} value={token} onChange={(e) => setToken(e.target.value)} placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." />
        {error && <p className="text-[13px] mt-2" style={{ color: "var(--danger)" }}>{error}</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">Header</label>
            {header && <CopyButton text={header} />}
          </div>
          <pre className="result-box" style={{ minHeight: 180 }}>{header || "{ ... }"}</pre>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label !mb-0">Payload</label>
            {payload && <CopyButton text={payload} />}
          </div>
          <pre className="result-box" style={{ minHeight: 180 }}>{payload || "{ ... }"}</pre>
        </div>
      </div>

      <div>
        <label className="label">Signature (raw)</label>
        <div className="result-box" style={{ minHeight: "auto" }}>{signature || "—"}</div>
      </div>

      {meta.length > 0 && (
        <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
          <p className="text-[13px] font-medium mb-3" style={{ color: "var(--text)" }}>Token metadata</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {meta.map((m) => (
              <div key={m.label} className="text-[13px]">
                <span className="text-muted">{m.label}: </span>
                <span style={{ color: m.value.startsWith("Expired") ? "var(--danger)" : "var(--text)" }}>{m.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-[11px] text-faint">Decoding only — this tool does not verify signatures. Never trust an unverified JWT on the server.</p>
    </div>
  );
}