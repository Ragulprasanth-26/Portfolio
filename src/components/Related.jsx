import React from "react";
import { ArrowUpRight } from "lucide-react";
import { collections } from "../content";
export function LinkList({ links }) {
  return (
    <div className="related">
      {links.map((path) => {
        const [group, id] = path.split("/"),
          target = collections[group].find((x) => x.slug === id);
        return (
          <a key={path} href={"#/" + path}>
            <small>{group}</small>
            {target.title}
            <ArrowUpRight />
          </a>
        );
      })}
    </div>
  );
}
export function Panel({ title, children }) {
  return (
    <div className="panel">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
