"use client";

import { useEffect, useRef, useState } from "react";

const initial = new Map([
  [
    "README.txt",
    "Try echo hello > note.txt, then open note.txt in File Explorer.",
  ],
]);
const help = "ls · cat FILE · echo TEXT > FILE · touch FILE · rm FILE · clear";
const button =
  "cursor-pointer rounded-md border border-white/20 px-3 py-2 hover:bg-white/10 focus-visible:outline-2";

export default function TerminalDemo() {
  const [files, setFiles] = useState(initial);
  const [entries, setEntries] = useState<string[]>([]);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [entries]);

  function run(command: string) {
    const line = command.trim();
    if (!line) return;
    if (line === "clear") {
      setEntries([]);
      return;
    }
    let output = "";
    const match =
      /^(?:(echo)\s+(.+?)\s*>\s*|(touch|cat|rm)\s+)([\w.-]{1,48})$/.exec(line);
    if (line === "help") output = help;
    else if (line === "ls")
      output = Array.from(files.keys()).join("  ") || "Empty folder";
    else if (match && ![".", ".."].includes(match[4])) {
      const [, echo, content, op, name] = match;
      const next = new Map(files);
      if (echo) next.set(name, content);
      else if (op === "touch") {
        if (!files.has(name)) next.set(name, "");
      } else if (!files.has(name)) output = "No such file: " + name;
      else if (op === "cat") output = files.get(name) || "(empty file)";
      else next.delete(name);
      setFiles(next);
    } else
      output = "Try help for commands. Use a simple filename without spaces.";
    setEntries((prev) => [
      ...prev.slice(-39),
      "$ " + line + (output ? "\n" + output : ""),
    ]);
  }

  return (
    <section
      id="terminal"
      aria-label="Browser OS terminal demo"
      className="scroll-mt-20 mb-12 overflow-hidden rounded-2xl border border-white/15 bg-[#09121d] font-mono text-sm text-slate-100"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <h2>
          Terminal <span className="text-emerald-300">~/demo</span>
        </h2>
        <button
          type="button"
          className={button}
          onClick={() => {
            setFiles(initial);
            setEntries([]);
            if (input.current) input.current.value = "";
          }}
        >
          Reset
        </button>
      </div>
      <div className="grid sm:grid-cols-[minmax(0,1fr)_32%]">
        <div className="min-w-0 p-4">
          <div
            role="log"
            aria-label="Terminal output"
            tabIndex={0}
            ref={log}
            className="h-36 overflow-auto whitespace-pre-wrap break-words leading-6"
          >
            <p className="text-slate-300">Create a file below or type help.</p>
            {entries.map((entry, i) => (
              <div key={i}>{entry}</div>
            ))}
          </div>
          <form
            className="flex items-center gap-2 border-t border-white/15 pt-2 text-emerald-300"
            onSubmit={(e) => {
              e.preventDefault();
              if (input.current) {
                run(input.current.value);
                input.current.value = "";
              }
            }}
          >
            ${" "}
            <input
              ref={input}
              className="min-w-0 flex-1 py-2 text-base placeholder:text-slate-400"
              aria-label="Terminal command"
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              maxLength={128}
              placeholder="Type a command"
            />
            <button className={button}>Run</button>
          </form>
        </div>
        <div className="max-h-56 overflow-auto bg-white/5 p-4">
          <h3 className="mb-2 text-slate-300">File Explorer</h3>
          {files.size === 0 && "Empty folder"}
          {Array.from(files.keys()).map((name) => (
            <button
              key={name}
              className="block w-full cursor-pointer break-all rounded py-2 text-left text-emerald-300 hover:underline"
              onClick={() => run("cat " + name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-4 text-xs">
        {["echo hello > note.txt", "cat note.txt", "ls", "help"].map((cmd) => (
          <button className={button} key={cmd} onClick={() => run(cmd)}>
            {cmd}
          </button>
        ))}
        <p className="mt-1 w-full text-slate-300">
          Mini demo. Files disappear when you leave this page.
        </p>
      </div>
    </section>
  );
}
