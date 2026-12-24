import React from "react";
import { Menu, X, ArrowUpRight as Out } from "lucide-react";
import { useState, useRef, useEffect } from "react";
const pages = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Skills",
  "Strengths",
];

export default function Header({ section }) {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  const btn = useRef();
  useEffect(() => {
    function scroll() {
      if (section) {
        set(section);
        return;
      }
      set(
        pages
          .filter(
            (p) =>
              document.getElementById(p.toLowerCase())?.getBoundingClientRect()
                .top < Math.max(145, innerHeight * 0.34),
          )
          .pop() || "Home",
      );
    }
    function key(e) {
      if (e.key === "Escape" && open) {
        toggle(false);
        btn.current.focus();
      }
    }
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", key);
    };
  }, [open, section]);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest("a")) toggle(false);
        }}
      >
        <a className="brand" href="#home" aria-label="Ragul Prasanth home">
          <svg viewBox="0 0 44 42" aria-hidden="true">
            <path
              d="M4 6h17a10 10 0 0 1 3 19l8 11H21L11 20h9a3.5 3.5 0 0 0 0-7H4ZM4 16h5l5 8v12H4Zm26-10h3a10 10 0 0 1 0 20h-4l4-7a3.2 3.2 0 0 0 0-6Z"
              fill="currentColor"
            />
          </svg>
          Ragul Prasanth
        </a>
        <button
          ref={btn}
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {pages.map((p) => (
            <a
              key={p}
              aria-current={active === p ? "location" : undefined}
              href={"#" + p.toLowerCase()}
            >
              {p}
            </a>
          ))}
        </nav>
        <a className="btn dark" href="#contact">
          Let’s talk <Out />
        </a>
      </div>
    </header>
  );
}
