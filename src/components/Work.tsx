import { useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Plus,
  Minus,
  X,
  Maximize2,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "../data/projects";
import { certificates, type Certificate } from "../data/certificates";

function Detail({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  const reduce = useReducedMotion();
  return (
    <>
      <button
        className="action"
        aria-label={label + " — " + title}
        onClick={() => {
          set(true);
          dialog.current?.showModal();
        }}
      >
        {label}
        <ArrowUpRight />
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => set(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="dialogTitle">
              <h3>{title}</h3>
              <button
                className="icon"
                aria-label="Close"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <div className="p-5 sm:p-7 space-y-5">{children}</div>
          </motion.div>
        )}
      </dialog>
    </>
  );
}
function Photo({
  item,
  full = false,
}: {
  item: Project | Certificate;
  full?: boolean;
}) {
  const [failed, set] = useState(false);
  const project = "alt" in item;
  const url =
    "/images/" + (project ? "projects" : "certificates") + "/" + item.image;
  const alt = project ? item.alt : item.title;
  return failed ? (
    <span role="status">{alt} — image unavailable</span>
  ) : (
    <img
      loading={full ? "eager" : "lazy"}
      alt={alt}
      onError={() => set(true)}
      src={url + (full ? "" : "-small") + ".webp"}
      srcSet={
        project && !full && item.image !== "shap"
          ? url + "-small.webp 680w, " + url + ".webp 1360w"
          : undefined
      }
      sizes="(max-width: 760px) 92vw, 540px"
    />
  );
}
function Links({ p }: { p: Project }) {
  return (
    <>
      {p.demo && (
        <a
          href={p.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={p.name + " live demo"}
        >
          <ExternalLink />
          Live demo
        </a>
      )}
      <a
        href={p.repo}
        target="_blank"
        rel="noreferrer"
        aria-label={p.name + " repository"}
      >
        <Github />
        GitHub
      </a>
    </>
  );
}
function Tags({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {p.stack.map((s) => (
        <span className="tag" key={s}>
          {s}
        </span>
      ))}
    </div>
  );
}
function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card flex flex-col">
      <div className="screen">
        <Photo item={p} />
      </div>
      <div className="p-5 sm:p-7 flex flex-col grow gap-4">
        <div>
          <small>{p.category}</small>
          <h3 className="mt-2">{p.name}</h3>
        </div>
        <p>{p.summary}</p>
        <ul className="grow">
          {p.features.slice(0, 2).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <Tags p={p} />
        <div className="links rule pt-2">
          <Detail label="View Details" title={p.name}>
            <small>{p.subtitle}</small>
            <Photo item={p} full />
            <div>
              <h4>Problem & goal</h4>
              <p>{p.problem}</p>
            </div>
            <div>
              <h4>Implementation</h4>
              <p>{p.implementation}</p>
            </div>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Tags p={p} />
            {p.note && <p className="text-sm">{p.note}</p>}
            <div className="links">
              <Links p={p} />
            </div>
          </Detail>
          <Links p={p} />
        </div>
        {p.image === "shap" && <p className="text-xs">{p.note}</p>}
      </div>
    </article>
  );
}
export function Projects() {
  return (
    <section id="projects">
      <h2>Selected Projects</h2>
      <p className="lead">
        Applications and experiments across software development, machine
        learning and artificial intelligence.
      </p>
      <div className="cards">
        {projects.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}
function Zoom({ c }: { c: Certificate }) {
  const [zoom, set] = useState(1);
  return (
    <>
      <div className="flex items-center gap-3">
        <button
          className="icon"
          aria-label="Zoom out"
          disabled={zoom <= 1}
          onClick={() => set(zoom - 0.5)}
        >
          <Minus />
        </button>
        <output>{zoom * 100}%</output>
        <button
          className="icon"
          aria-label="Zoom in"
          disabled={zoom >= 6}
          onClick={() => set(zoom + 0.5)}
        >
          <Plus />
        </button>
        <button
          className="icon"
          aria-label="Fit certificate"
          onClick={() => set(1)}
        >
          <Maximize2 />
        </button>
      </div>
      <div
        className="overflow-auto max-h-[54dvh]"
        tabIndex={0}
        aria-label="Certificate image"
      >
        <div style={{ width: zoom * 100 + "%" }}>
          <Photo item={c} full />
        </div>
      </div>
    </>
  );
}
export function Certificates() {
  return (
    <section id="certificates">
      <h2>Selected Certifications</h2>
      <p className="lead">
        Python programming and cybersecurity internship credentials.
      </p>
      <div className="cards">
        {certificates.map((c) => (
          <article
            className="card p-5 flex gap-5 items-start flex-wrap lg:flex-nowrap"
            key={c.title}
          >
            <div className="thumb">
              <Photo item={c} />
            </div>
            <div>
              <small>{c.category}</small>
              <h3 className="minor">{c.title}</h3>
              <p className="text-sm">
                {c.issuer}
                {c.date && " · " + c.date}
              </p>
              <div className="links">
                <Detail label="View Certificate" title={c.title}>
                  <Zoom c={c} />
                </Detail>
                {c.verify && (
                  <a href={c.verify} target="_blank" rel="noreferrer">
                    Verify
                    <ExternalLink />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
