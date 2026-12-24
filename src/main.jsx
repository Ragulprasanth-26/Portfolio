import React, { useState, useLayoutEffect, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import "./glass.css";
import "./profile.css";
import "./pages.css";
import Header from "./components/Header";
import Contact from "./components/Contact";
import Home from "./pages/Home";
import { collections } from "./content";
import Details from "./pages/Details";
function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => setHash(location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const [, group, slug] = hash.split("/");
  const item = Object.hasOwn(collections, group)
    ? collections[group].find((i) => i.slug === slug)
    : null;
  useLayoutEffect(() => {
    document.title =
      (item ? item.title + " | " : "") + "Ragul Prasanth — Software Engineer";
    if (item || hash.startsWith("#/")) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.querySelector("main").focus({ preventScroll: true });
    } else if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    }
  }, [hash]);
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Header section={item ? group[0].toUpperCase() + group.slice(1) : null} />
      <main tabIndex="-1">
        {item ? (
          <Details key={hash} group={group} item={item} />
        ) : hash.startsWith("#/") ? (
          <section className="wrap section">
            <h2>Page not found</h2>
            <a href="#home">Return home</a>
          </section>
        ) : (
          <Home />
        )}
      </main>
      <Contact />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
