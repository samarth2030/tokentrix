"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";

const STORAGE_KEY = "tokentrix-prompt-templates";

interface Template {
  id: string;
  name: string;
  content: string;
}

const DEFAULT_TEMPLATES: Template[] = [
  {
    id: "default-1",
    name: "Blog post outline",
    content: `You are an expert content strategist.

Write a detailed blog post outline about {{topic}} for {{audience}}.

Requirements:
- Tone: {{tone}}
- Length: {{length}}
- Include an intro, {{sections}} main sections, and a conclusion
- Add 3 SEO title options`,
  },
  {
    id: "default-2",
    name: "Code review",
    content: `Review the following {{language}} code for:
- Bugs and edge cases
- Security issues
- Performance problems
- Readability

Context: {{context}}

Code:
{{code}}`,
  },
];

function extractVariables(text: string): string[] {
  const matches = text.match(/\{\{([a-zA-Z0-9_\- ]+)\}\}/g) || [];
  const names = matches.map((m) => m.replace(/\{\{|\}\}/g, "").trim());
  return Array.from(new Set(names));
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function loadInitial(): { templates: Template[]; activeId: string } {
  if (typeof window === "undefined") return { templates: DEFAULT_TEMPLATES, activeId: DEFAULT_TEMPLATES[0].id };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Template[];
      if (Array.isArray(parsed) && parsed.length > 0) return { templates: parsed, activeId: parsed[0].id };
    }
  } catch { /* ignore */ }
  return { templates: DEFAULT_TEMPLATES, activeId: DEFAULT_TEMPLATES[0].id };
}

export function PromptTemplateBuilder() {
  const [initial] = useState(loadInitial);
  const [templates, setTemplates] = useState<Template[]>(initial.templates);
  const [activeId, setActiveId] = useState(initial.activeId);
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    } catch {
      // ignore
    }
  }, [templates]);

  const active = templates.find((t) => t.id === activeId) || templates[0];
  const variables = useMemo(() => extractVariables(active.content), [active.content]);

  const rendered = useMemo(() => {
    let out = active.content;
    for (const v of variables) {
      const val = values[v] ?? "";
      out = out.replaceAll(`{{${v}}}`, val || `{{${v}}}`);
    }
    return out;
  }, [active.content, variables, values]);

  const updateActive = (patch: Partial<Template>) => {
    setTemplates((prev) => prev.map((t) => (t.id === active.id ? { ...t, ...patch } : t)));
  };

  const addTemplate = () => {
    const t: Template = { id: uid(), name: "New template", content: "Write a {{thing}} about {{topic}}." };
    setTemplates((prev) => [t, ...prev]);
    setActiveId(t.id);
    setValues({});
  };

  const deleteTemplate = () => {
    if (templates.length === 1) return;
    const next = templates.filter((t) => t.id !== active.id);
    setTemplates(next);
    setActiveId(next[0].id);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end gap-4">
        <div className="flex-1">
          <label className="label" htmlFor="tpl-select">Template</label>
          <select id="tpl-select" className="input-base" value={active.id} onChange={(e) => { setActiveId(e.target.value); setValues({}); }}>
            {templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary" type="button" onClick={addTemplate}>New template</button>
          <button className="btn btn-ghost text-[13px]" type="button" onClick={deleteTemplate} disabled={templates.length === 1}>Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="tpl-name">Template name</label>
            <input id="tpl-name" className="input-base" value={active.name} onChange={(e) => updateActive({ name: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="tpl-content">Template (use {"{{variable}}"} for placeholders)</label>
            <textarea id="tpl-content" className="input-base" style={{ minHeight: 260 }} value={active.content} onChange={(e) => updateActive({ content: e.target.value })} />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label !mb-0">Variables</label>
              <span className="text-[11px] text-faint">{variables.length} detected</span>
            </div>
            {variables.length === 0 ? (
              <div className="rounded-lg border p-4 text-[13px] text-muted" style={{ borderColor: "var(--border)", background: "var(--bg-subtle)" }}>
                No variables detected. Add one like <code className="kbd">{"{{topic}}"}</code>.
              </div>
            ) : (
              <div className="space-y-3">
                {variables.map((v) => (
                  <div key={v}>
                    <label className="label" htmlFor={`var-${v}`}>{v}</label>
                    <input id={`var-${v}`} className="input-base" value={values[v] || ""} onChange={(e) => setValues((prev) => ({ ...prev, [v]: e.target.value }))} placeholder={`Value for ${v}...`} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-3 mb-2">
          <label className="label !mb-0">Rendered prompt</label>
          <CopyButton text={rendered} label="Copy prompt" />
        </div>
        <pre className="result-box" style={{ minHeight: 180 }}>{rendered}</pre>
      </div>
      <p className="text-[11px] text-faint">Templates are saved to your browser&apos;s local storage on this device.</p>
    </div>
  );
}
