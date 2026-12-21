"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";

const PRESETS = [
  { label: "Every minute", value: "* * * * *" },
  { label: "Every 5 minutes", value: "*/5 * * * *" },
  { label: "Hourly", value: "0 * * * *" },
  { label: "Daily at midnight", value: "0 0 * * *" },
  { label: "Daily at 9am", value: "0 9 * * *" },
  { label: "Weekly (Mon 9am)", value: "0 9 * * 1" },
  { label: "Monthly (1st, 9am)", value: "0 9 1 * *" },
  { label: "Weekdays 9am", value: "0 9 * * 1-5" },
];

const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function describePart(value: string, type: "min" | "hour" | "dom" | "mon" | "dow"): string {
  if (value === "*") {
    return { min: "every minute", hour: "of every hour", dom: "on every day", mon: "in every month", dow: "on every day of the week" }[type];
  }
  if (value.startsWith("*/")) return `every ${value.slice(2)} ${ {min:"minutes",hour:"hours",dom:"days",mon:"months",dow:"days of week"}[type] }`;
  if (value.includes(",")) return { min: `at minutes ${value}`, hour: `at hours ${value}`, dom: `on days ${value}`, mon: `in months ${value}`, dow: `on ${value.split(",").map(v=>DOW[Number(v)]||v).join(", ")}` }[type];
  if (value.includes("-")) return { min: `from minute ${value}`, hour: `from hour ${value}`, dom: `from day ${value}`, mon: `from month ${value}`, dow: `from ${DOW[Number(value.split("-")[0])] || value} to ${DOW[Number(value.split("-")[1])] || value}` }[type];
  // single value
  switch (type) {
    case "min": return `at minute ${value}`;
    case "hour": return `at ${value.padStart(2,"0")}:00`;
    case "dom": return `on day ${value} of the month`;
    case "mon": return `in ${MONTHS[Number(value)] || value}`;
    case "dow": return `on ${DOW[Number(value)] || value}`;
  }
}

function describeCron(expr: string): string {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return "Enter a valid 5-field cron expression (minute hour day-of-month month day-of-week).";
  const [min, hour, dom, mon, dow] = parts;
  // nice common cases
  if (expr === "* * * * *") return "Runs every minute.";
  if (min.startsWith("*/") && hour === "*" && dom === "*" && mon === "*" && dow === "*") return `Runs every ${min.slice(2)} minutes.`;
  if (hour === "*" && dom === "*" && mon === "*" && dow === "*" && !min.includes("*")) return `Runs at minute ${min} of every hour.`;
  const pieces = [describePart(min, "min"), describePart(hour, "hour"), describePart(dom, "dom"), describePart(mon, "mon"), describePart(dow, "dow")];
  return `Runs ${pieces[0]}, ${pieces[1]}, ${pieces[2]}, ${pieces[3]}, ${pieces[4]}.`;
}

export function CronGenerator() {
  const [min, setMin] = useState("0");
  const [hour, setHour] = useState("9");
  const [dom, setDom] = useState("*");
  const [mon, setMon] = useState("*");
  const [dow, setDow] = useState("1-5");

  const expression = `${min} ${hour} ${dom} ${mon} ${dow}`;
  const description = useMemo(() => describeCron(expression), [expression]);

  const applyPreset = (v: string) => {
    const [a,b,c,d,e] = v.split(" ");
    setMin(a); setHour(b); setDom(c); setMon(d); setDow(e);
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="label">Presets</label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button key={p.value} className={`btn ${expression === p.value ? "btn-primary" : "btn-secondary"} !py-1.5 !px-3 text-[12px]`} onClick={() => applyPreset(p.value)} type="button">
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Minute", value: min, set: setMin, hint: "0-59" },
          { label: "Hour", value: hour, set: setHour, hint: "0-23" },
          { label: "Day (month)", value: dom, set: setDom, hint: "1-31" },
          { label: "Month", value: mon, set: setMon, hint: "1-12" },
          { label: "Day (week)", value: dow, set: setDow, hint: "0-6 (Sun=0)" },
        ].map((f) => (
          <div key={f.label}>
            <label className="label">{f.label}</label>
            <input className="input-base mono" value={f.value} onChange={(e) => f.set(e.target.value)} />
            <p className="text-[10px] text-faint mt-1">{f.hint}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] text-muted mb-2">Cron expression</p>
            <p className="mono text-[22px] font-semibold" style={{ color: "var(--accent)" }}>{expression}</p>
          </div>
          <CopyButton text={expression} label="Copy expression" />
        </div>
        <div className="mt-4 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
          <p className="text-[11px] text-muted mb-1">Human readable</p>
          <p className="text-[14px]" style={{ color: "var(--text)" }}>{description}</p>
        </div>
      </div>

      <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)" }}>
        <p className="text-[12px] font-medium mb-2" style={{ color: "var(--text)" }}>Field reference</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-[11px] text-muted mono">
          <div className="p-2 rounded bg-[var(--bg-subtle)]">* = any</div>
          <div className="p-2 rounded bg-[var(--bg-subtle)]">*/5 = every 5</div>
          <div className="p-2 rounded bg-[var(--bg-subtle)]">1-5 = range</div>
          <div className="p-2 rounded bg-[var(--bg-subtle)]">1,3,5 = list</div>
          <div className="p-2 rounded bg-[var(--bg-subtle)]">0 = Sun (DOW)</div>
        </div>
      </div>
    </div>
  );
}


