import React, { useEffect, useRef, useState } from "react";

const records = [
  {
    title: "Class 10",
    year: "2019",
    school: "Ramanathan Chettiar Municipal High School",
    value: 86,
    max: 100,
    hue: "#3465c7",
  },
  {
    title: "Class 12",
    year: "2021",
    school: "Karaikudi Maharishi Vidya Mandir",
    value: 87,
    max: 100,
    hue: "#7652c8",
  },
  {
    title: "B.E. · ECE",
    year: "2021 – 2025",
    school: "Mount Zion College of Engineering and Technology",
    value: 8.4,
    max: 10,
    hue: "#087978",
  },
];

function GradeRing({ value, max }) {
  const percent = max === 100;
  return (
    <div
      className="gradeRing"
      role="img"
      aria-label={
        percent ? value + " percent" : "CGPA " + value + " out of " + max
      }
    >
      <svg viewBox="0 0 110 110" aria-hidden="true">
        <circle cx="55" cy="55" r="48" />
        <circle
          cx="55"
          cy="55"
          r="48"
          pathLength="100"
          strokeDasharray="100"
          style={{ "--offset": 100 - (100 * value) / max }}
        />
      </svg>
      <strong>
        {value}
        {percent ? "%" : <em>/10</em>}
      </strong>
      <span>{percent ? "Marks" : "CGPA"}</span>
    </div>
  );
}

export default function Education() {
  const ref = useRef(null);
  const [ready, show] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) {
      show(true);
      return;
    }
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        show(true);
        watcher.disconnect();
      }
    });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);
  return (
    <div ref={ref} className={"education" + (ready ? " entered" : "")}>
      <div className="eduTitle">
        <h3>Education</h3>
        <span>Electronics & Communication Engineering · Anna University</span>
      </div>
      <div className="gradeGrid">
        {records.map((record) => (
          <div
            className="gradeCard"
            key={record.title}
            style={{ "--hue": record.hue }}
          >
            <GradeRing {...record} />
            <div>
              <time>{record.year}</time>
              <h4>{record.title}</h4>
              <p>{record.school}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
