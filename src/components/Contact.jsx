import React from "react";
import { Copy, Check, Phone, ArrowUp, ArrowUpRight as Out } from "lucide-react";
import Toon from "./Toon";
import { useState } from "react";
import { github, email, external } from "../data";
export default function Contact() {
  const [msg, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Copied");
    } catch {
      set("Select the address to copy");
    }
    setTimeout(() => set(""), 2800);
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <Toon pose="wave" />
        <div className="email">
          <a href={"mailto:" + email}>{email}</a>
          <button aria-label="Copy email" onClick={copy}>
            {msg === "Copied" ? <Check /> : <Copy />}
          </button>
        </div>
        <div aria-live="polite">{msg}</div>
        <div className="contacts">
          <a href="tel:+919025820446">
            <Phone /> +91 90258 20446
          </a>
          <a {...external} href={github}>
            GitHub <Out />
          </a>
          <a {...external} href="https://leetcode.com/u/RagulPrasanth26/">
            LeetCode <Out />
          </a>
        </div>
        <div className="end">
          © {new Date().getFullYear()} Ragul Prasanth
          <a href="#home">
            Home <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
