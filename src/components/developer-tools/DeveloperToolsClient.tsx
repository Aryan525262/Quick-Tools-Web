"use client";
import { useMemo, useState } from "react";

const area =
  "w-full rounded-lg border border-slate-300 bg-slate-950 p-3 font-mono text-xs leading-6 text-slate-100 focus:border-indigo-500 focus:outline-none sm:text-sm";
function Editor({
  label,
  value,
  onChange,
  rows = 13,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block min-w-0 space-y-2 text-slate-950 dark:text-white">
      <span className="text-sm font-bold text-slate-950 dark:text-white">{label}</span>
      <textarea
        spellCheck={false}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={area}
      />
    </label>
  );
}
function download(name: string, value: string) {
  const u = URL.createObjectURL(
    new Blob([value], { type: "text/plain;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  URL.revokeObjectURL(u);
}
function copy(value: string) {
  void navigator.clipboard?.writeText(value);
}
function Buttons({
  value,
  name,
  clear,
}: {
  value: string;
  name: string;
  clear: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => copy(value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus:ring-offset-slate-950"
      >
        Copy
      </button>
      <button
        onClick={() => download(name, value)}
        className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Download
      </button>
      <button
        onClick={clear}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      >
        Reset
      </button>
    </div>
  );
}

export function JsonDiffTool() {
  const [a, setA] = useState('{"name":"QuickTools","version":1,"active":true}'),
    [b, setB] = useState(
      '{"name":"QuickTools","version":2,"description":"Free tools","active":true}',
    );
  
const diff = useMemo(() => {
  try {
    const x: unknown = JSON.parse(a);
    const y: unknown = JSON.parse(b);

    const out: {
      path: string;
      type: string;
      before: string;
      after: string;
    }[] = [];

    const isRecord = (
      value: unknown
    ): value is Record<string, unknown> =>
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value);

    const stringify = (value: unknown): string =>
      JSON.stringify(value) ?? String(value);

    const walk = (
      left: unknown,
      right: unknown,
      path = "$"
    ): void => {
      if (JSON.stringify(left) === JSON.stringify(right)) {
        return;
      }

      if (isRecord(left) && isRecord(right)) {
        const keys = new Set([
          ...Object.keys(left),
          ...Object.keys(right),
        ]);

        for (const key of keys) {
          const hasLeft = Object.prototype.hasOwnProperty.call(
            left,
            key
          );

          const hasRight = Object.prototype.hasOwnProperty.call(
            right,
            key
          );

          if (!hasLeft || !hasRight) {
            out.push({
              path: `${path}.${key}`,
              type: hasLeft ? "Removed" : "Added",
              before: hasLeft ? stringify(left[key]) : "—",
              after: hasRight ? stringify(right[key]) : "—",
            });
          } else {
            walk(left[key], right[key], `${path}.${key}`);
          }
        }
      } else {
        out.push({
          path,
          type: "Changed",
          before: stringify(left),
          after: stringify(right),
        });
      }
    };

    walk(x, y);

    return { out, error: "" };
  } catch (e) {
    return {
      out: [],
      error: e instanceof Error ? e.message : "Invalid JSON",
    };
  }
}, [a, b]);

  const report = diff.out
    .map((x) => `${x.type} ${x.path}: ${x.before} => ${x.after}`)
    .join("\n");
  return (
    <div className="space-y-4 text-slate-900 dark:text-slate-100">
      <div className="grid gap-4 lg:grid-cols-2">
        <Editor label="Original JSON" value={a} onChange={setA} />
        <Editor label="Updated JSON" value={b} onChange={setB} />
      </div>
      {diff.error ? (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          {diff.error}
        </p>
      ) : (
        <>
          <p className="text-sm font-semibold text-slate-950 dark:text-white">
            {diff.out.length} difference(s) found
          </p>
          {diff.out.length === 0 ? (
            <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
              Documents are identical.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <table className="w-full min-w-[580px] bg-white text-left text-sm text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                <thead className="bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                  <tr>
                    {["Type", "JSON path", "Before", "After"].map((h) => (
                      <th key={h} className="p-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {diff.out.map((x, i) => (
                    <tr key={i}>
                      <td className="p-3 font-semibold">{x.type}</td>
                      <td className="p-3 font-mono text-xs">{x.path}</td>
                      <td className="p-3 font-mono text-xs text-rose-700 dark:text-rose-300">
                        {x.before}
                      </td>
                      <td className="p-3 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                        {x.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Buttons
            value={report}
            name="json-diff.txt"
            clear={() => {
              setA("");
              setB("");
            }}
          />
        </>
      )}
    </div>
  );
}

export function CodeFormatterTool() {
  const [lang, setLang] = useState("json"),
    [code, setCode] = useState(
      '{"project":"quicktools","tools":["json","regex"],"free":true}',
    ),
    [out, setOut] = useState(""),
    [error, setError] = useState("");
  const format = () => {
    try {
      let v = code;
      if (lang === "json") v = JSON.stringify(JSON.parse(code), null, 2);
      else if (lang === "html") v = code.replace(/>\s*</g, ">\n<");
      else if (lang === "css")
        v = code
          .replace(/\s*\{\s*/g, " {\n  ")
          .replace(/;\s*/g, ";\n  ")
          .replace(/\s*}\s*/g, "\n}\n")
          .trim();
      else {
        let depth = 0,
          quote = "",
          line = "",
          result = "";
        for (let i = 0; i < code.length; i++) {
          const c = code[i];
          if (quote) {
            line += c;
            if (c === quote && code[i - 1] !== "\\") quote = "";
            continue;
          }
          if (["'", '"', "`"].includes(c)) {
            quote = c;
            line += c;
          } else if (c === "{" || c === "[") {
            line += c;
            result += "  ".repeat(depth) + line.trim() + "\n";
            line = "";
            depth++;
          } else if (c === "}" || c === "]") {
            if (line.trim()) result += "  ".repeat(depth) + line.trim() + "\n";
            line = "";
            depth = Math.max(0, depth - 1);
            result += "  ".repeat(depth) + c + "\n";
          } else if (c === ";") {
            line += c;
            result += "  ".repeat(depth) + line.trim() + "\n";
            line = "";
          } else line += c;
        }
        if (line.trim()) result += "  ".repeat(depth) + line.trim();
        v = result.trimEnd();
      }
      setOut(v);
      setError("");
    } catch (e) {
      setOut("");
      setError(e instanceof Error ? e.message : "Formatting failed");
    }
  };
  return (
    <div className="space-y-4 text-slate-900 dark:text-slate-100">
      <label className="text-sm font-semibold text-slate-950 dark:text-white">
        Language{" "}
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="ml-2 rounded-lg border border-slate-300 bg-white p-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="json">JSON</option>
          <option value="javascript">JavaScript / TypeScript (basic)</option>
          <option value="html">HTML (basic)</option>
          <option value="css">CSS (basic)</option>
        </select>
      </label>
      <Editor label="Source code" value={code} onChange={setCode} />
      <button
        onClick={format}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Format code
      </button>
      {error && (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          {error}
        </p>
      )}
      {out && (
        <>
          <Editor label="Formatted output" value={out} onChange={setOut} />
          <Buttons
            value={out}
            name={`formatted.${lang === "javascript" ? "js" : lang}`}
            clear={() => {
              setCode("");
              setOut("");
              setError("");
            }}
          />
        </>
      )}
    </div>
  );
}

export function RegexPlaygroundTool() {
  const [pattern, setPattern] = useState("(\\w+)@(\\w+\\.\\w+)"),
    [flags, setFlags] = useState("gi"),
    [input, setInput] = useState(
      "Contact hello@example.com or team@quicktools.dev",
    ),
    [replacement, setReplacement] = useState("[$1]");
  const data = useMemo(() => {
    try {
      const re = new RegExp(pattern, flags),
        global = new RegExp(
          re.source,
          re.flags.includes("g") ? re.flags : re.flags + "g",
        );
      return {
        matches: [...input.matchAll(global)],
        output: input.replace(re, replacement),
        error: "",
      };
    } catch (e) {
      return {
        matches: [],
        output: "",
        error: e instanceof Error ? e.message : "Invalid expression",
      };
    }
  }, [pattern, flags, input, replacement]);
  return (
    <div className="space-y-4 text-slate-900 dark:text-slate-100">
      <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
        <label className="space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
          Pattern
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
        </label>
        <label className="space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
          Flags
          <input
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
        </label>
      </div>
      <Editor label="Test text" value={input} onChange={setInput} />
      <label className="block space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
        Replacement
        <input
          value={replacement}
          onChange={(e) => setReplacement(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </label>
      {data.error ? (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          {data.error}
        </p>
      ) : (
        <>
          <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
            {data.matches.length} match(es)
          </p>
          <div className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <h3 className="mb-2 font-semibold">Capture groups</h3>
            {data.matches.map((m, i) => (
              <p key={i} className="border-b border-slate-200 py-2 text-sm dark:border-slate-700">
                <code>{m[0]}</code>{" "}
                <span className="text-xs text-slate-700 dark:text-slate-300">at {m.index}</span>
                {m.slice(1).map((g, j) => (
                  <span key={j} className="ml-2 text-xs text-slate-700 dark:text-slate-300">
                    Group {j + 1}: {g}
                  </span>
                ))}
              </p>
            ))}
          </div>
          <Editor
            label="Replacement preview"
            value={data.output}
            onChange={() => {}}
          />
          <Buttons
            value={data.output}
            name="regex-result.txt"
            clear={() => {
              setPattern("");
              setInput("");
              setReplacement("");
            }}
          />
        </>
      )}
    </div>
  );
}

const employees = [
  { id: 1, name: "Ava", role: "developer", salary: 72000, active: true },
  { id: 2, name: "Noah", role: "designer", salary: 65000, active: true },
  { id: 3, name: "Mia", role: "developer", salary: 81000, active: false },
  { id: 4, name: "Leo", role: "analyst", salary: 59000, active: true },
];
export function SqlWorkspaceTool() {
  const [query, setQuery] = useState(
      "SELECT id, name, role, salary FROM employees WHERE role = 'developer' ORDER BY salary DESC LIMIT 10;",
    ),
    [cols, setCols] = useState<string[]>([]),
    [rows, setRows] = useState<string[][]>([]),
    [error, setError] = useState("");
  const run = () => {
    try {
      const m = query
        .trim()
        .replace(/;$/, "")
        .match(
          /^SELECT\s+(.+?)\s+FROM\s+employees(?:\s+WHERE\s+(\w+)\s*(=|!=|>|<|>=|<=)\s*(?:'([^']*)'|(\d+)))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i,
        );
      if (!m)
        throw Error(
          "Supported: SELECT columns FROM employees with optional one WHERE comparison, ORDER BY and LIMIT.",
        );
      const [, field, where, op, str, num, order, dir, limit] = m;
      let data = [...employees] as Record<string, string | number | boolean>[];
      if (where) {
        if (!(where in employees[0])) throw Error("Unknown WHERE column");
        const val = num !== undefined ? Number(num) : str;
        data = data.filter((r) => {
          const x = r[where];
          if (op === "=") return String(x) === String(val);
          if (op === "!=") return String(x) !== String(val);
          if (op === ">") return Number(x) > Number(val);
          if (op === "<") return Number(x) < Number(val);
          if (op === ">=") return Number(x) >= Number(val);
          return Number(x) <= Number(val);
        });
      }
      if (order) {
        if (!(order in employees[0])) throw Error("Unknown ORDER BY column");
        data.sort(
          (a, b) =>
            (a[order] === b[order]
              ? 0
              : String(a[order]).localeCompare(String(b[order]), undefined, {
                  numeric: true,
                })) * (dir?.toUpperCase() === "DESC" ? -1 : 1),
        );
      }
      if (limit) data = data.slice(0, Math.min(100, Number(limit)));
      const fields =
        field.trim() === "*"
          ? Object.keys(employees[0])
          : field.split(",").map((s) => s.trim());
      if (fields.some((f) => !(f in employees[0])))
        throw Error(
          "Unknown selected column. Available: " +
            Object.keys(employees[0]).join(", "),
        );
      setCols(fields);
      setRows(data.map((r) => fields.map((f) => String(r[f]))));
      setError("");
    } catch (e) {
      setCols([]);
      setRows([]);
      setError(e instanceof Error ? e.message : "Query error");
    }
  };
  const formatted = query
    .replace(/\s+/g, " ")
    .replace(/\b(SELECT|FROM|WHERE|ORDER BY|LIMIT)\b/gi, "\n$1")
    .trim();
  return (
    <div className="space-y-4 text-slate-900 dark:text-slate-100">
      <p className="text-sm text-slate-700 dark:text-slate-300">
        Browser-only SQL learning sandbox. Sample table <code>employees</code>{" "}
        has four rows. Supports SELECT, one simple WHERE comparison, ORDER BY
        and LIMIT; this is not a full SQL engine.
      </p>
      <section className="overflow-hidden rounded-xl border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">Example table: employees</h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
            This is the sample data available to query. Use these exact column names in your SQL.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm text-slate-900 dark:text-slate-100">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                {["Column", "Data type", "Example value", "Description"].map((heading) => (
                  <th key={heading} className="px-3 py-2.5 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {[
                ["id", "INT", "1", "Unique employee ID"],
                ["name", "VARCHAR", "Ava", "Employee name"],
                ["role", "VARCHAR", "developer", "Job role"],
                ["salary", "INT", "72000", "Annual salary (sample units)"],
                ["active", "BOOLEAN", "true", "Whether the employee is active"],
              ].map(([column, type, example, description]) => (
                <tr key={column}>
                  <td className="px-3 py-2 font-mono font-semibold">{column}</td>
                  <td className="px-3 py-2">{type}</td>
                  <td className="px-3 py-2 font-mono">{example}</td>
                  <td className="px-3 py-2">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-700">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">Sample rows</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm text-slate-900 dark:text-slate-100">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  {["id", "name", "role", "salary", "active"].map((heading) => (
                    <th key={heading} className="px-3 py-2 font-semibold">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td className="px-3 py-2">{employee.id}</td>
                    <td className="px-3 py-2">{employee.name}</td>
                    <td className="px-3 py-2">{employee.role}</td>
                    <td className="px-3 py-2">{employee.salary}</td>
                    <td className="px-3 py-2">{String(employee.active)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="border-t border-slate-200 px-4 py-3 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300">
          Try: <code className="rounded bg-slate-100 px-1.5 py-1 dark:bg-slate-800">SELECT name, salary FROM employees WHERE role = &apos;developer&apos; ORDER BY salary DESC;</code>
        </p>
      </section>
      <Editor label="SQL query" value={query} onChange={setQuery} />
      <div className="flex flex-wrap gap-2">
        <button
          onClick={run}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Run query
        </button>
        <button
          onClick={() => setQuery(formatted)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Format SQL
        </button>
        <button
          onClick={() => setQuery("SELECT * FROM employees;")}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Sample query
        </button>
      </div>
      {error && (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          {error}
        </p>
      )}
      {cols.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <p className="p-3 text-xs text-slate-700 dark:text-slate-300">
            {rows.length} row(s) returned
          </p>
          <table className="w-full bg-white text-left text-sm text-slate-900 dark:bg-slate-900 dark:text-slate-100">
            <thead className="bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
              <tr>
                {cols.map((c) => (
                  <th key={c} className="p-3">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((r, i) => (
                <tr key={i}>
                  {r.map((v, j) => (
                    <td key={j} className="p-3">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const presets: {
  group: string;
  items: { label: string; key: string; content: string }[];
}[] = [
  {
    group: "Languages & frameworks",
    items: [
      {
        label: "Node.js",
        key: "node",
        content: "node_modules/\nnpm-debug.log*\n",
      },
      { label: "Next.js", key: "next", content: ".next/\nout/\n" },
      {
        label: "Python",
        key: "python",
        content: "__pycache__/\n*.py[cod]\n.venv/\nvenv/\n",
      },
      { label: "Java", key: "java", content: "*.class\ntarget/\n" },
      { label: "C / C++", key: "cpp", content: "*.o\n*.obj\n*.exe\n" },
      { label: "Go", key: "go", content: "bin/\n" },
      { label: "Rust", key: "rust", content: "target/\n" },
      { label: "PHP", key: "php", content: "vendor/\n" },
      { label: "Flutter", key: "flutter", content: ".dart_tool/\nbuild/\n" },
    ],
  },
  {
    group: "Operating systems",
    items: [
      { label: "Windows", key: "windows", content: "Thumbs.db\nDesktop.ini\n" },
      { label: "macOS", key: "mac", content: ".DS_Store\n.AppleDouble\n" },
      { label: "Linux", key: "linux", content: "*~\n.Trash-*\n" },
    ],
  },
  {
    group: "Editors",
    items: [
      {
        label: "VS Code",
        key: "vscode",
        content: ".vscode/\n!.vscode/extensions.json\n",
      },
      { label: "JetBrains", key: "jetbrains", content: ".idea/\n*.iml\n" },
      { label: "Vim", key: "vim", content: "[._]*.sw[a-z]\n" },
    ],
  },
];
export function GitignoreGeneratorTool() {
  const [selected, setSelected] = useState(["node", "next", "mac", "vscode"]),
    toggle = (key: string) =>
      setSelected((s) =>
        s.includes(key) ? s.filter((x) => x !== key) : [...s, key],
      );
  const output = presets
    .flatMap((g) => g.items)
    .filter((x) => selected.includes(x.key))
    .map((x) => x.content.trim())
    .join("\n\n");
  return (
    <div className="space-y-4 text-slate-900 dark:text-slate-100">
      <p className="text-sm text-slate-700 dark:text-slate-300">
        Select project technologies and environments. Review generated patterns
        before committing the file.
      </p>
      {presets.map((g) => (
        <fieldset key={g.group} className="rounded-lg border border-slate-300 bg-white p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <legend className="px-1 text-sm font-bold">{g.group}</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((x) => (
              <label key={x.key} className="flex items-center gap-2 text-sm font-medium text-slate-950 dark:text-white">
                <input
                  type="checkbox"
                  checked={selected.includes(x.key)}
                  onChange={() => toggle(x.key)}
                  className="accent-indigo-600"
                />
                {x.label}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <h3 className="font-semibold">Generated .gitignore</h3>
      <pre className="max-h-80 overflow-auto rounded-lg bg-slate-950 p-4 text-xs leading-6 text-white">
        {output || "# Select presets above"}
      </pre>
      <Buttons value={output} name=".gitignore" clear={() => setSelected([])} />
    </div>
  );
}

export function ReadmeGeneratorTool() {
  const [name, setName] = useState("My Project"),
    [desc, setDesc] = useState(
      "A short description of what this project does.",
    ),
    [features, setFeatures] = useState(
      "Fast and easy to use\nSimple configuration\nOpen source",
    ),
    [install, setInstall] = useState("npm install"),
    [run, setRun] = useState("npm run dev"),
    [license, setLicense] = useState("MIT"),
    [repo, setRepo] = useState("https://github.com/username/project");
  const output = `# ${name || "Project"}\n\n${desc}\n\n## Features\n${features
    .split("\n")
    .filter(Boolean)
    .map((x) => "- " + x)
    .join(
      "\n",
    )}\n\n## Getting Started\n\n### Installation\n\n\`\`\`bash\n${install}\n\`\`\`\n\n### Run locally\n\n\`\`\`bash\n${run}\n\`\`\`\n\n## License\n\n${license}\n\n## Repository\n\n${repo}\n`;
  return (
    <div className="space-y-4 text-slate-900 dark:text-slate-100">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
          Project name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
        </label>
        <label className="space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
          License
          <input
            value={license}
            onChange={(e) => setLicense(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
        </label>
      </div>
      <label className="block space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
        Description
        <textarea
          rows={2}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </label>
      <label className="block space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
        Features (one per line)
        <textarea
          rows={4}
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
          Install command
          <input
            value={install}
            onChange={(e) => setInstall(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white p-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
        </label>
        <label className="space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
          Run command
          <input
            value={run}
            onChange={(e) => setRun(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white p-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
        </label>
      </div>
      <label className="block space-y-1 text-sm font-semibold text-slate-950 dark:text-white">
        Repository URL
        <input
          value={repo}
          onChange={(e) => setRepo(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">README preview</h3>
        <Buttons
          value={output}
          name="README.md"
          clear={() => {
            setName("");
            setDesc("");
            setFeatures("");
          }}
        />
      </div>
      <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap rounded-lg border border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
        {output}
      </pre>
    </div>
  );
}
