export type ToolCategory = "AI & LLM" | "JSON & Data" | "Web Dev & Code" | "SEO & Frontend";

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDef {
  slug: string;
  title: string;
  shortDescription: string;
  category: ToolCategory;
  keywords: string[];
  faqs: ToolFAQ[];
}

export const CATEGORIES: ToolCategory[] = [
  "AI & LLM",
  "JSON & Data",
  "Web Dev & Code",
  "SEO & Frontend",
];

export const tools: ToolDef[] = [
  // AI & LLM
  {
    slug: "gemini-api-cost-calculator",
    title: "Gemini API Cost Calculator",
    shortDescription: "Estimate Google Gemini API costs by model, input tokens, and output tokens.",
    category: "AI & LLM",
    keywords: ["gemini pricing", "gemini cost calculator", "google ai cost"],
    faqs: [
      { question: "How is Gemini API cost calculated?", answer: "Cost is based on the number of input and output tokens processed by the selected Gemini model. Each model has its own per-million-token rate." },
      { question: "Are these prices exact?", answer: "Prices are estimates based on published rates in the Tokentrix config. Always confirm current pricing on Google's official pricing page before billing decisions." },
      { question: "Does this tool send my data anywhere?", answer: "No. All calculations run 100% in your browser. No text or token counts are sent to any server." },
    ],
  },
  {
    slug: "openai-token-counter",
    title: "OpenAI Token Counter",
    shortDescription: "Count tokens for OpenAI models and estimate prompt cost.",
    category: "AI & LLM",
    keywords: ["openai token counter", "gpt token count", "tiktoken online"],
    faqs: [
      { question: "How accurate is this token counter?", answer: "Tokentrix uses a lightweight GPT-style byte-pair estimate that is usually close for English text and code. For exact counts, use OpenAI's official tiktoken library." },
      { question: "Which OpenAI models are supported?", answer: "You can estimate tokens and costs for popular models like GPT-4o, GPT-4o mini, GPT-4.1, and o-series models using the built-in pricing table." },
      { question: "Is my prompt stored?", answer: "No. Everything runs locally in your browser." },
    ],
  },
  {
    slug: "claude-context-window-calculator",
    title: "Claude Context Window Calculator",
    shortDescription: "Check how much of Claude's context window your prompt uses and what it costs.",
    category: "AI & LLM",
    keywords: ["claude context window", "anthropic token calculator", "claude cost"],
    faqs: [
      { question: "What is a context window?", answer: "The context window is the maximum number of tokens (input plus output) a model can process in a single request. Exceeding it causes errors or truncation." },
      { question: "How do I reduce token usage?", answer: "Trim unnecessary instructions, compress examples, remove repeated context, and use structured prompts. The calculator shows your usage percentage so you can optimize." },
      { question: "Does this include output tokens?", answer: "You can enter an expected output token count to see total request size and estimated cost including both input and output." },
    ],
  },
  {
    slug: "ai-prompt-template-builder",
    title: "AI Prompt Template Builder",
    shortDescription: "Build reusable AI prompt templates with variables you can fill in and copy.",
    category: "AI & LLM",
    keywords: ["prompt template builder", "ai prompt generator", "prompt variables"],
    faqs: [
      { question: "How do prompt variables work?", answer: "Use {{variable_name}} placeholders in your template. Tokentrix detects them automatically and gives you inputs to fill each value, producing a ready-to-use prompt." },
      { question: "Can I save templates?", answer: "Templates are stored in your browser's local storage so they persist on this device. No account or server is needed." },
      { question: "What models is this useful for?", answer: "Prompt templates work with any LLM including ChatGPT, Claude, Gemini, Llama, and Mistral." },
    ],
  },
  {
    slug: "system-prompt-token-checker",
    title: "System Prompt Token Checker",
    shortDescription: "Measure your system prompt's token footprint and see how much context remains.",
    category: "AI & LLM",
    keywords: ["system prompt tokens", "prompt size checker", "llm context budget"],
    faqs: [
      { question: "Why check system prompt tokens?", answer: "System prompts are sent with every request and consume context budget. A large system prompt reduces room for user messages and model output." },
      { question: "What is a good system prompt size?", answer: "It depends on the task, but many production system prompts aim for under 1,000-2,000 tokens. Complex agents may need more, but should be measured deliberately." },
      { question: "Does this tool upload my system prompt?", answer: "No. Token counting happens entirely in your browser." },
    ],
  },

  // JSON & Data
  {
    slug: "json-to-typescript",
    title: "JSON to TypeScript",
    shortDescription: "Convert JSON objects into TypeScript interfaces.",
    category: "JSON & Data",
    keywords: ["json to typescript", "json to interface", "typescript generator"],
    faqs: [
      { question: "Does it handle nested objects?", answer: "Yes. Nested objects are converted into separate named interfaces, and arrays are typed based on their contents." },
      { question: "Can I customize the root interface name?", answer: "Yes. You can set the root type name before generating the output." },
      { question: "Is my JSON data safe?", answer: "Yes. Conversion runs fully client-side; your data never leaves the browser." },
    ],
  },
  {
    slug: "json-to-zod",
    title: "JSON to Zod Schema",
    shortDescription: "Generate Zod schemas from JSON for runtime-safe TypeScript validation.",
    category: "JSON & Data",
    keywords: ["json to zod", "zod schema generator", "typescript validation"],
    faqs: [
      { question: "What is Zod?", answer: "Zod is a TypeScript-first schema validation library. It lets you validate data at runtime while inferring static TypeScript types." },
      { question: "Does the generated schema handle arrays and nulls?", answer: "Yes. The generator detects strings, numbers, booleans, nulls, arrays, and nested objects to produce a practical Zod schema." },
      { question: "Should I refine the generated schema?", answer: "Yes. Generated schemas are a great starting point. Add constraints like .min(), .email(), or .uuid() to match your real business rules." },
    ],
  },
  {
    slug: "json-formatter-validator",
    title: "JSON Formatter & Validator",
    shortDescription: "Format, prettify, minify, and validate JSON with clear error messages.",
    category: "JSON & Data",
    keywords: ["json formatter", "json validator", "prettify json"],
    faqs: [
      { question: "What happens if my JSON is invalid?", answer: "The tool shows a clear error message so you can locate and fix the syntax issue quickly." },
      { question: "Can I minify JSON too?", answer: "Yes. You can switch between pretty-printed and minified output with one click." },
      { question: "Does it support large JSON?", answer: "It works well for typical API payloads and config files. Very large files depend on your browser's available memory since everything runs locally." },
    ],
  },
  {
    slug: "json-to-csv",
    title: "JSON to CSV Converter",
    shortDescription: "Convert JSON arrays into downloadable CSV files.",
    category: "JSON & Data",
    keywords: ["json to csv", "convert json csv", "export csv"],
    faqs: [
      { question: "What JSON shape is supported?", answer: "The tool expects an array of objects. Keys become CSV headers and values become rows." },
      { question: "How are nested objects handled?", answer: "Nested values are serialized as JSON strings in the CSV cell to preserve data without losing structure." },
      { question: "Can I download the result?", answer: "Yes. You can copy the CSV or download it as a .csv file directly from your browser." },
    ],
  },
  {
    slug: "csv-to-json",
    title: "CSV to JSON Converter",
    shortDescription: "Turn CSV data into clean JSON arrays you can use in apps and APIs.",
    category: "JSON & Data",
    keywords: ["csv to json", "convert csv json", "csv parser"],
    faqs: [
      { question: "Does the first row need to be headers?", answer: "Yes. The first row is used as the JSON keys for each object." },
      { question: "Can it handle quoted commas?", answer: "Yes. The parser supports quoted fields, including commas inside quoted values." },
      { question: "Is any data uploaded?", answer: "No. Parsing happens locally in your browser." },
    ],
  },
  {
    slug: "yaml-to-json",
    title: "YAML to JSON Converter",
    shortDescription: "Convert YAML to JSON and JSON to YAML with a simple in-browser editor.",
    category: "JSON & Data",
    keywords: ["yaml to json", "json to yaml", "yaml converter"],
    faqs: [
      { question: "Does it support JSON to YAML too?", answer: "Yes. You can convert in both directions using the mode toggle." },
      { question: "Is this useful for Kubernetes or CI configs?", answer: "Absolutely. It's handy for converting config snippets between YAML and JSON formats used by DevOps tools." },
      { question: "Is my config uploaded?", answer: "No. All conversion is done client-side." },
    ],
  },
  {
    slug: "env-validator",
    title: ".env Validator",
    shortDescription: "Validate .env files for missing keys, duplicates, and formatting issues.",
    category: "JSON & Data",
    keywords: ["env validator", "dotenv checker", "env file linter"],
    faqs: [
      { question: "What issues does it detect?", answer: "It flags duplicate keys, invalid lines, missing values, suspicious spacing, and optionally checks against a required-key list." },
      { question: "Can I compare against required keys?", answer: "Yes. Paste a list of required keys and the tool will report which ones are missing." },
      { question: "Are my secrets safe?", answer: "The tool runs entirely in your browser. Still, avoid pasting production secrets into any shared machine." },
    ],
  },

  // Web Dev & Code
  {
    slug: "regex-tester",
    title: "Regex Tester",
    shortDescription: "Test regular expressions with live matches, flags, and group highlights.",
    category: "Web Dev & Code",
    keywords: ["regex tester", "regular expression tester", "regex debugger"],
    faqs: [
      { question: "Which regex flavor is used?", answer: "This tool uses JavaScript's built-in RegExp engine, matching how regex behaves in browsers and Node.js." },
      { question: "Can I use flags like g, i, and m?", answer: "Yes. You can toggle common flags and see matches update in real time." },
      { question: "Why does my regex behave differently in Python?", answer: "Regex engines vary across languages. Always confirm behavior in your target runtime for advanced features like lookbehind or named groups." },
    ],
  },
  {
    slug: "cron-expression-generator",
    title: "Cron Expression Generator",
    shortDescription: "Build and understand cron schedules with human-readable previews.",
    category: "Web Dev & Code",
    keywords: ["cron generator", "cron expression builder", "crontab generator"],
    faqs: [
      { question: "What cron format does this use?", answer: "It uses the standard 5-field cron format: minute, hour, day of month, month, and day of week." },
      { question: "Can I start from a preset?", answer: "Yes. Pick common schedules like every minute, hourly, daily, or weekly, then fine-tune the fields." },
      { question: "Are cron timezones handled?", answer: "Cron expressions themselves don't include timezones. Your server or scheduler (like cron, GitHub Actions, or Vercel Cron) determines the timezone." },
    ],
  },
  {
    slug: "diff-checker",
    title: "Diff Checker",
    shortDescription: "Compare two texts side by side and spot additions, removals, and changes.",
    category: "Web Dev & Code",
    keywords: ["diff checker", "text compare", "code diff tool"],
    faqs: [
      { question: "Does it compare line by line?", answer: "Yes. The diff view highlights added, removed, and unchanged lines for quick review." },
      { question: "Can I use it for code?", answer: "Yes. It works for code, config, JSON, or any plain text." },
      { question: "Is my text uploaded?", answer: "No. The comparison runs entirely in your browser." },
    ],
  },
  {
    slug: "base64-encoder-decoder",
    title: "Base64 Encoder / Decoder",
    shortDescription: "Encode text to Base64 or decode Base64 back to readable text.",
    category: "Web Dev & Code",
    keywords: ["base64 encoder", "base64 decoder", "base64 online"],
    faqs: [
      { question: "Is Base64 encryption?", answer: "No. Base64 is an encoding scheme, not encryption. It makes data safe for transport but does not secure it." },
      { question: "Does it support Unicode text?", answer: "Yes. The tool handles UTF-8 text so emojis and non-Latin characters encode and decode correctly." },
      { question: "Why does my Base64 decode fail?", answer: "The input may be malformed, URL-safe Base64, or missing padding. Check that you pasted the full encoded string." },
    ],
  },
  {
    slug: "url-encoder-decoder",
    title: "URL Encoder / Decoder",
    shortDescription: "Encode or decode URL components and query strings safely.",
    category: "Web Dev & Code",
    keywords: ["url encoder", "url decoder", "percent encoding"],
    faqs: [
      { question: "When should I encode a URL?", answer: "Encode values when placing user input into query parameters or path segments to avoid breaking the URL structure." },
      { question: "What's the difference between encodeURI and encodeURIComponent?", answer: "encodeURIComponent encodes more characters and is safer for query values. This tool uses component encoding for predictable results." },
      { question: "Can I decode a full URL?", answer: "Yes. Paste an encoded URL or component and the tool will decode percent-encoded characters." },
    ],
  },
  {
    slug: "jwt-decoder",
    title: "JWT Decoder",
    shortDescription: "Decode JWT headers and payloads locally without verifying secrets.",
    category: "Web Dev & Code",
    keywords: ["jwt decoder", "decode jwt", "json web token"],
    faqs: [
      { question: "Does this verify the JWT signature?", answer: "No. This tool only decodes the header and payload. Signature verification requires the secret or public key and should be done on a trusted backend." },
      { question: "Is it safe to paste a JWT here?", answer: "Decoding happens locally in your browser. However, JWTs can contain sensitive data, so avoid pasting production tokens on untrusted devices." },
      { question: "Why is my JWT invalid?", answer: "A JWT must have three base64url-encoded parts separated by dots. Check for truncation or extra characters." },
    ],
  },

  // SEO & Frontend
  {
    slug: "meta-tag-previewer",
    title: "Meta Tag Previewer",
    shortDescription: "Preview how your title and meta description may appear in search and social.",
    category: "SEO & Frontend",
    keywords: ["meta tag previewer", "seo title preview", "open graph preview"],
    faqs: [
      { question: "Does this guarantee how Google will display my snippet?", answer: "No. Search engines may rewrite titles and descriptions. This preview helps you stay within common length guidelines." },
      { question: "What lengths are recommended?", answer: "A common guideline is ~50-60 characters for titles and ~120-160 characters for meta descriptions, but it varies by pixel width." },
      { question: "Can I preview Open Graph tags?", answer: "Yes. The tool shows a simple social preview based on your title, description, and URL." },
    ],
  },
  {
    slug: "robots-txt-generator",
    title: "Robots.txt Generator",
    shortDescription: "Generate a robots.txt file to guide search engine crawlers.",
    category: "SEO & Frontend",
    keywords: ["robots.txt generator", "robots file", "seo crawler rules"],
    faqs: [
      { question: "What is robots.txt?", answer: "robots.txt is a file that tells web crawlers which paths they can or cannot access on your site." },
      { question: "Does robots.txt block a page from Google completely?", answer: "Not always. It prevents crawling, but a URL may still be indexed if linked elsewhere. Use noindex for indexing control." },
      { question: "Should I include my sitemap?", answer: "Yes. Adding a Sitemap directive helps crawlers discover your important URLs." },
    ],
  },
  {
    slug: "sitemap-xml-generator",
    title: "Sitemap XML Generator",
    shortDescription: "Create a clean XML sitemap from a list of URLs.",
    category: "SEO & Frontend",
    keywords: ["sitemap generator", "xml sitemap", "seo sitemap"],
    faqs: [
      { question: "What URLs should go in a sitemap?", answer: "Include canonical, indexable URLs that you want search engines to discover and rank. Exclude redirects, noindex pages, and duplicates." },
      { question: "Do I need lastmod and priority?", answer: "lastmod is useful when accurate. Priority and changefreq are optional hints and are often ignored by major search engines." },
      { question: "Where do I put my sitemap?", answer: "Commonly at /sitemap.xml, and you should reference it in robots.txt and Google Search Console." },
    ],
  },
  {
    slug: "markdown-to-html",
    title: "Markdown to HTML Converter",
    shortDescription: "Convert Markdown into clean HTML you can copy or download.",
    category: "SEO & Frontend",
    keywords: ["markdown to html", "md to html", "markdown converter"],
    faqs: [
      { question: "Which Markdown features are supported?", answer: "Common features like headings, lists, links, emphasis, code blocks, blockquotes, and paragraphs are supported." },
      { question: "Is the HTML sanitized?", answer: "The converter generates HTML from Markdown syntax. If you embed raw HTML, review it before publishing." },
      { question: "Can I copy the output?", answer: "Yes. You can copy the HTML output or use it directly in your project." },
    ],
  },
  {
    slug: "html-to-markdown",
    title: "HTML to Markdown Converter",
    shortDescription: "Convert simple HTML into readable Markdown.",
    category: "SEO & Frontend",
    keywords: ["html to markdown", "html to md", "markdown converter"],
    faqs: [
      { question: "What HTML tags are supported?", answer: "Common tags like headings, paragraphs, links, strong/em, lists, code, pre, and blockquotes are converted." },
      { question: "Will complex layouts convert perfectly?", answer: "Complex HTML/CSS layouts may not map cleanly to Markdown. The tool is best for content-focused markup." },
      { question: "Does this run locally?", answer: "Yes. Conversion happens entirely in your browser." },
    ],
  },
  {
    slug: "px-to-rem-converter",
    title: "PX to REM Converter",
    shortDescription: "Convert pixels to rem (and back) for accessible, scalable CSS.",
    category: "SEO & Frontend",
    keywords: ["px to rem", "rem converter", "css units converter"],
    faqs: [
      { question: "What base font size should I use?", answer: "Most browsers default to 16px. Use a different base only if your project explicitly sets a different root font size." },
      { question: "Why use rem instead of px?", answer: "rem units scale with the user's root font size, improving accessibility and responsive typography." },
      { question: "Can I convert rem back to px?", answer: "Yes. The tool supports both directions." },
    ],
  },
];

export function getToolBySlug(slug: string): ToolDef | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): ToolDef[] {
  return tools.filter((t) => t.category === category);
}

export function getRelatedTools(slug: string, count = 3): ToolDef[] {
  const tool = getToolBySlug(slug);
  if (!tool) return tools.slice(0, count);
  const sameCategory = tools.filter((t) => t.category === tool.category && t.slug !== slug);
  const others = tools.filter((t) => t.category !== tool.category);
  return [...sameCategory, ...others].slice(0, count);
}

export const siteConfig = {
  name: "Tokentrix",
  description: "Client-side AI and developer utilities. Count tokens, compare model costs, and use JSON, regex, cron, and SEO tools in your browser.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://tokentrix.vercel.app").replace(/\/$/, ""),
  contactEmail: "tokenbench.contact@gmail.com",
};

export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}



