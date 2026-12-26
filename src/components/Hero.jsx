import React from "react";
import {
  ArrowUpRight as Out,
  Download,
  MapPin,
  Github,
  Mail,
  CodeXml,
  FileText,
} from "lucide-react";
import Toon from "./Toon";
import { github, email, external } from "../data";
function Portrait() {
  return (
    <div
      className="portrait"
      onPointerMove={(e) => {
        const a = e.currentTarget,
          b = a.getBoundingClientRect();
        a.style.setProperty(
          "--dx",
          ((e.clientX - b.left) / b.width - 0.5) * 18 + "px",
        );
        a.style.setProperty(
          "--dy",
          ((e.clientY - b.top) / b.height - 0.5) * 18 + "px",
        );
      }}
    >
      <div className="aura" />
      <div className="halo" />
      <div className="circle">
        <Toon pose="suit" />
      </div>
      <div className="orb pearl" />
      <div className="orb violet" />
      <div className="orb tiny" />
      <a className="morph" href="#/skills/pdf-engineering">
        <FileText /> PDF engineering <Out />
      </a>
      <a
        className="dev-chip"
        href="#/skills/languages"
        aria-label="Explore programming languages"
      >
        <CodeXml />
      </a>
    </div>
  );
}
export default function Hero() {
  return (
    <section id="home" className="wrap hero">
      <div className="intro">
        <div className="label">Hello, I’m</div>
        <h1>Ragul Prasanth</h1>
        <div className="role">Software Engineer</div>
        <p>
          I develop the EJ2 PDF library at <strong>Syncfusion</strong>.
          Alongside my engineering role, I co-founded <strong>We3x</strong> to
          support local businesses and teach students practical IT skills.
        </p>
        <div className="actions">
          <a className="btn blue" href="#projects">
            View projects <Out />
          </a>
          <a className="btn outline" href="./Ragul-Prasanth.pdf" download>
            Download CV <Download />
          </a>
        </div>
        <div className="meta">
          <MapPin /> Karaikudi, India <i />
          <a {...external} href={github} aria-label="GitHub">
            <Github />
          </a>
          <a href={"mailto:" + email} aria-label="Email Ragul">
            <Mail />
          </a>
        </div>
      </div>
      <Portrait />
    </section>
  );
}
