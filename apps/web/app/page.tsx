"use client";
import { useRef, useState, useEffect } from "react";
import {
  ArrowUpRight,
  Download,
  Moon,
  Sun,
  Mail,
  ChevronRight,
  X,
  Layers,
  Map,
  Braces,
  Building2,
  Table2,
  Gauge,
  GitBranch,
  Workflow,
  FlaskConical,
  Blocks,
} from "lucide-react";
import { work } from "./content";
const icons = [
  Layers,
  Braces,
  Building2,
  Map,
  Table2,
  Gauge,
  GitBranch,
  Workflow,
  FlaskConical,
  Blocks,
];
function Terrain() {
  return (
    <svg className="terrain" viewBox="0 0 320 230" aria-hidden="true">
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".85" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="320" height="230" fill="url(#dots)" opacity=".26" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          transform={"translate(178 99) scale(" + (0.08 + i * 0.064) + ")"}
          fill="none"
          stroke="currentColor"
          opacity={i % 5 ? ".24" : ".48"}
          strokeWidth=".83"
          vectorEffect="non-scaling-stroke"
          d="M-102 33C-112 1 -64 1 -58 -27 S-38 -82 5 -67 S44 -34 82 -28 S116 31 68 38 S42 99 -3 81 S-35 47 -59 56 S-95 57 -102 33Z"
        />
      ))}
      <g stroke="var(--accent)" fill="none">
        <path strokeDasharray="3 4" d="M178 6V196M17 99H305" />
        <circle cx="178" cy="99" r="14" />
        <circle cx="178" cy="99" r="5" fill="var(--accent)" />
      </g>
      <text
        x="188"
        y="216"
        fill="currentColor"
        fontSize="11"
        fontFamily="monospace"
      >
        12.97°N 77.59°E
      </text>
    </svg>
  );
}
export default function Home() {
  const [dark, set] = useState(false),
    [i, select] = useState(0),
    ref = useRef<HTMLDialogElement>(null);
  const [id, title, claim, action, detail, hint] = work[i];
  useEffect(() => {
    set(document.documentElement.dataset.theme === "dark");
    function sync() {
      const index = work.findIndex((w) => w[0] === location.hash.slice(1));
      if (index >= 0) {
        select(index);
        ref.current?.showModal();
      } else ref.current?.close();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <main>
      <nav>
        <b className="logo">
          RS<span>.</span>
        </b>
        <small className="status">Available for work</small>
        <button
          aria-label="Toggle theme"
          onClick={() => {
            document.documentElement.dataset.theme = localStorage.theme = dark
              ? "light"
              : "dark";
            set(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <a className="cta" download href="/Ravi-Pratap-Singh.pdf">
          <Download size={16} />
          Download PDF
        </a>
      </nav>
      <header>
        <div>
          <small>Frontend & platform engineer</small>
          <h1>
            Ravi Pratap Singh<span>.</span>
          </h1>
          <p>
            I build configurable interfaces and high-performance maps for
            enterprise software. I spent five years at AiDash building tools
            used by 100+ utility companies.
          </p>
          <div className="links">
            <a href="mailto:raviand26748@gmail.com">
              <Mail size={16} />
              Email
            </a>
            <a href="https://github.com/ravirps">
              GitHub <ArrowUpRight />
            </a>
            <a href="https://linkedin.com/in/ravi-singh-iitbhu">
              LinkedIn <ArrowUpRight />
            </a>
            <em>Bengaluru, India</em>
          </div>
        </div>
        <Terrain />
      </header>
      <section>
        <aside>01 / Experience</aside>
        <article>
          <div className="line">
            <h2>AiDash</h2>
            <time>Apr 2021 — Jun 2026</time>
          </div>
          <strong>Software Engineer II</strong>
          <p className="path">Intern → SDE 1 → SDE 2</p>
          <div className="guide">
            Select an achievement to explore the solution
          </div>
          {work.map(([key, name, body], j) => {
            const Icon = icons[j];
            return (
              <a className="row" key={key} href={"#" + key}>
                <i>
                  <Icon />
                </i>
                <div>
                  <b>{name}</b>
                  <p>{body}</p>
                </div>
                <ChevronRight />
              </a>
            );
          })}
        </article>
      </section>
      <section>
        <aside>02 / Expertise</aside>
        <article>
          {[
            "React · TypeScript · Next.js · Storybook",
            "Mapbox GL JS · AG Grid · Redux-Saga · React Query",
            "Cypress · Playwright · Jest · Webpack · Vite",
          ].map((t) => (
            <p key={t}>{t}</p>
          ))}
        </article>
      </section>
      <section>
        <aside>03 / Education</aside>
        <article>
          <div className="line">
            <b>IIT (BHU) Varanasi</b>
            <time>2017 — 2021</time>
          </div>
          <p>B.Tech in Chemical Engineering · 8.13/10</p>
        </article>
      </section>
      <footer>
        <a href="mailto:raviand26748@gmail.com">raviand26748@gmail.com ↗</a>
      </footer>
      <dialog
        ref={ref}
        onClose={() => {
          if (location.hash) history.replaceState(null, "", location.pathname);
        }}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="panel">
          <button aria-label="Close" onClick={() => ref.current?.close()}>
            <X />
          </button>
          <small>AiDash / {String(i + 1).padStart(2, "0")}</small>
          <h2>{title}</h2>
          <p>{claim}</p>
          <h3>My contribution</h3>
          <p>{detail}</p>
          <h3>Independent demonstration</h3>
          <p>{hint}</p>
          <a
            className="cta"
            href={
              id === "ui"
                ? "/storybook/?path=/story/ravi-ui-inspection-workspace--plan-inspections"
                : "/lab/" + id + "/"
            }
          >
            {action}
            <ArrowUpRight />
          </a>
          <p>
            <a href="https://github.com/ravirps/portfolio/tree/interactive-resume">
              View source ↗
            </a>
          </p>
        </div>
      </dialog>
    </main>
  );
}
