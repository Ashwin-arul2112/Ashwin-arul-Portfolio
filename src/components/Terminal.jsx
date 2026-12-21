"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { projects } from "@/data/projects";
import { ROOMS } from "@/lib/journey";
import { THEMES } from "@/lib/themes";
import { setWords } from "@/lib/words";

const SECTIONS = ROOMS.map(({ id }) => id).filter((id) => id !== "home");
const QUICK = ["help", "projects", "theme green", "contact"];

const HELP = [
  ["about, education, skills, projects, contact", "open a room"],
  ["ls", "list projects"],
  ["open <1-3>", "open a project on GitHub"],
  ["photo", "show the real photo"],
  ["resume", "download my resume"],
  ["email, github, linkedin", "reach me"],
  ["simple", "switch to everyday words"],
  ["theme <red|green|amber>", "change the screen colour"],
  ["clear", "clean up"],
];

/* Links between rooms get the page wipe, so commands press a real link. */
function follow(href, attributes = {}) {
  const link = Object.assign(document.createElement("a"), { href, ...attributes });
  document.body.append(link);
  link.click();
  link.remove();
}
const visit = (href) => follow(href, { target: "_blank", rel: "noopener noreferrer" });

/** A small command line: every command does something real on this page. */
export default function Terminal({ onPhoto, children }) {
  const [lines, setLines] = useState([]);
  const [fresh, setFresh] = useState(true);
  const [value, setValue] = useState("");
  const log = useRef(null);
  const input = useRef(null);
  const past = useRef({ list: [], at: 0 });

  useEffect(() => {
    if (lines.length) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);

  const answer = (text) => {
    const [name = "", argument = ""] = text.toLowerCase().split(/\s+/);
    const section = name.replace(/^\.?\//, "");
    if (SECTIONS.includes(section)) {
      follow(`/${section}`);
      return `opening ./${section}`;
    }
    switch (name) {
      case "cd":
        if (SECTIONS.includes(argument)) return answer(argument);
        return `no such directory. Try: ${SECTIONS.join(", ")}`;
      case "help":
        return (
          <dl className="grid gap-x-6 sm:grid-cols-[auto_1fr]">
            {HELP.map(([command, what]) => (
              <div key={command} className="contents">
                <dt className="text-accent">{command}</dt>
                <dd className="mb-2 sm:mb-0">{what}</dd>
              </div>
            ))}
          </dl>
        );
      case "ls":
        return projects.map((project, i) => (
          <span key={project.title} className="block">
            <span className="text-accent">{i + 1}</span> {project.title}
          </span>
        ));
      case "open": {
        const project = projects[Number(argument) - 1];
        if (!project) return `open what? Type a number from 1 to ${projects.length}`;
        visit(project.github);
        return `opening ${project.title}`;
      }
      case "whoami":
        return "guest. The one you are looking for is Ashwin Arul.";
      case "photo":
        onPhoto();
        return "opening photo";
      case "resume":
        follow("/Ashwinarul_Resume.pdf", { download: "" });
        return "downloading resume";
      case "email":
        follow(`mailto:${site.email}`);
        return site.email;
      case "github":
      case "linkedin":
        visit(site[name]);
        return `opening ${name}`;
      case "theme":
        if (!THEMES.includes(argument)) return `pick one: ${THEMES.join(", ")}`;
        document.documentElement.setAttribute("data-theme", argument);
        return `screen set to ${argument}`;
      case "simple":
        setWords("simple");
        return "switched to simple words";
      case "sudo":
        return "nice try. This incident will be reported to nobody.";
      default:
        return `command not found: ${name}. Type help`;
    }
  };

  const run = (raw) => {
    const text = raw.trim();
    setValue("");
    if (!text) return;
    past.current.list.push(text);
    past.current.at = past.current.list.length;
    if (text.toLowerCase() === "clear") {
      setLines([]);
      setFresh(false);
      return;
    }
    const output = answer(text);
    setLines((current) => [...current.slice(-30), { id: past.current.list.length, text, output }]);
  };

  const onKeyDown = (event) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const { list, at } = past.current;
    const next = Math.max(0, Math.min(list.length, at + (event.key === "ArrowUp" ? -1 : 1)));
    past.current.at = next;
    setValue(list[next] ?? "");
  };

  return (
    <div className="flex h-full flex-col">
      <div
        ref={log}
        data-scrolls
        className="mt-3 min-h-0 flex-1 overflow-y-auto break-words p-4 pt-3 sm:p-5 md:p-7 md:pb-4 md:pt-4"
        // a click on empty space goes to the prompt, as in a real terminal
        onClick={(event) => event.target === event.currentTarget && input.current.focus()}
      >
        {fresh && children}
        <div role="log">
          {lines.map(({ id, text, output }) => (
            <div key={id} className="mt-4">
              <p>
                <span className="text-accent">$</span> {text}
              </p>
              <div className="text-dim">{output}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-5 md:px-7">
        {QUICK.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => run(command)}
            className="min-h-11 px-2 text-dim underline decoration-accent underline-offset-4 hover:bg-accent hover:text-screen"
          >
            {command}
          </button>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          run(value);
        }}
        className="flex items-center border-t border-accent/40 px-5 md:px-7"
      >
        <label htmlFor="command" className="shrink-0 text-accent">
          <span aria-hidden="true" className="hidden sm:inline">guest@ashwin:~$</span>
          <span aria-hidden="true" className="sm:hidden">$</span>
          <span className="sr-only">Type a command</span>
        </label>
        <input
          ref={input}
          id="command"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="type help"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="h-14 w-full px-3 focus-visible:outline-offset-[-6px] min-w-0 bg-transparent caret-accent outline-none placeholder:text-dim"
        />
      </form>
    </div>
  );
}
