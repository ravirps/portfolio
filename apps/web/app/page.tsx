"use client";
import { useRef, useState, useEffect } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Play,
  Download,
  Moon,
  Sun,
  Mail,
  ChevronRight,
  X,
  Layers,
  Map,
  Braces,
  Table2,
  Gauge,
  GitBranch,
  Workflow,
} from "lucide-react";
import { work, profile, stories, demos } from "./content";
const icons = [Braces, Layers, Map, Table2, Workflow, Gauge, GitBranch];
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
      const hash = location.hash.slice(1);
      const key =
        hash === "tenants"
          ? "schema"
          : ["testing", "pipeline"].includes(hash)
            ? "migration"
            : hash;
      const index = work.findIndex((w) => w[0] === key);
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
          <small>{profile.title}</small>
          <h1>
            {profile.name}
            <span>.</span>
          </h1>
          <p>{profile.summary}</p>
          <div className="links">
            <a href={"mailto:" + profile.email}>
              <Mail size={16} />
              <span className="screen-only">Email</span>
              <span className="print-only">{profile.email}</span>
            </a>
            <a
              className="print-only"
              href={"tel:" + profile.phone.replaceAll(" ", "")}
            >
              {profile.phone}
            </a>
            <a href={profile.github}>
              GitHub <ArrowUpRight />
            </a>
            <a href={profile.linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
            <a className="print-only" href={profile.portfolio}>
              Portfolio ↗
            </a>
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
          <strong>Software Engineer (SDE 2) · Bangalore, India</strong>
          <p className="path">Software Engineering Intern → SDE 1 → SDE 2</p>
          <p>IVMS · Vegetation management platform for utility companies</p>
          <div className="guide">
            Select an achievement for details or open a demo below.
          </div>
          {work.map(([key, name, body], j) => {
            const Icon = icons[j];
            const story =
              key === "migration" || key === "performance"
                ? null
                : stories[key];
            return (
              <div key={key}>
                <a className="row" href={"#" + key}>
                  <i>
                    <Icon />
                  </i>
                  <div>
                    <b>{name}</b>
                    <p>{body}</p>
                  </div>
                  <ChevronRight />
                </a>
                <div className="demo-links" role="group" aria-label={name}>
                  {story && (
                    <a
                      href={"/storybook/?path=/story/" + story}
                      aria-label={name + " Storybook"}
                    >
                      <BookOpen />
                      Storybook
                    </a>
                  )}
                  <a
                    href={demos[key]}
                    aria-label={
                      name +
                      (key === "migration" ? " walkthrough" : " live demo")
                    }
                  >
                    <Play />
                    {key === "migration" ? "Walkthrough" : "Live demo"}
                  </a>
                </div>
              </div>
            );
          })}
        </article>
      </section>
      <section>
        <aside>02 / Technical skills</aside>
        <article>
          {profile.skills.map(([category, items]) => (
            <p key={category}>
              <strong>{category}</strong> · {items}
            </p>
          ))}
        </article>
      </section>
      <section>
        <aside>03 / Education</aside>
        <article>
          <div className="line">
            <b>Indian Institute of Technology (BHU), Varanasi</b>
            <time>Jul 2017 — Jun 2021</time>
          </div>
          <p>Bachelor of Technology in Chemical Engineering · CGPA 8.13/10</p>
        </article>
      </section>
      <footer>
        <a href={"mailto:" + profile.email}>{profile.email} ↗</a>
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
              id === "ui" || id === "screens" || id === "map"
                ? "/storybook/?path=/story/" + stories[id]
                : "/lab/" + id + "/"
            }
          >
            {action}
            <ArrowUpRight />
          </a>
          <p>
            {id === "migration" && (
              <>
                <a href="/lab/testing/">Test report ↗</a> ·{" "}
                <a href="/lab/pipeline/">CI/CD pipeline ↗</a>
                <br />
              </>
            )}
            {id === "map" && (
              <>
                <a href="/lab/map/">Try layer filtering ↗</a>
                <br />
              </>
            )}
            <a href="https://github.com/ravirps/portfolio/tree/main">
              View source ↗
            </a>
          </p>
        </div>
      </dialog>
    </main>
  );
}
