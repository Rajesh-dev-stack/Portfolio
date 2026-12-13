import { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { documents } from "../data/profile";
const sections = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Education",
  "Certificates",
  "Contact",
];
export function Header() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function spy() {
      const found = sections.filter(
        (s) =>
          document.getElementById(s.toLowerCase())!.getBoundingClientRect()
            .top <= 110,
      );
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : found.at(-1) || "Home",
      );
    }
    spy();
    window.addEventListener("scroll", spy);
    window.addEventListener("resize", spy);
    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, []);
  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.theme = theme;
    } catch {
      /* Keep the in-memory theme when storage is disabled. */
    }
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between gap-2 h-[72px]">
        <a
          className="logo"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="Rajesh Das home"
        >
          RD<span>.</span>
        </a>
        <div className="controls flex items-center gap-2 sm:gap-4">
          <button
            className="icon"
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            onClick={toggle}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a
            className="button compact"
            href={documents[0].url}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Resume <ArrowUpRight />
          </a>
          <button
            className="icon hamburger"
            ref={menu}
            aria-label="Navigation menu"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" className={open ? "shown" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              href={"#" + s.toLowerCase()}
              aria-current={active === s ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {s}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
