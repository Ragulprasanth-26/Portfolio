import { roles } from "../data";
const info = [
  [
    "syncfusion",
    "document",
    ["JavaScript", "TypeScript", "EJ2 PDF"],
    "Building library features",
    "I work with PDF structure and syntax to support document creation, reading and annotation. I also contribute to encryption and digital signature features.",
    "Debugging with the team",
    "For a reported bug, I trace the unexpected behavior through the library and discuss the relevant code changes with the engineers working on that area.",
    ["pdf-engineering", "languages", "developer-tools"],
  ],
  [
    "we3x",
    "suit",
    ["Entrepreneurship", "Project management", "IT education"],
    "Setting project priorities",
    "As CTO, I work with my co-founders to turn a business need into a technical plan. For a boutique, customers need to choose a size and colour. For an event venue, they need to find a suitable space and make an enquiry. Those differences guide what we prioritise.",
    "Connecting teaching to client needs",
    "At We3x Institute, I help shape hands-on IT training. A familiar task, like deciding what information belongs on a booking form, gives students a starting point for learning how an interface and a database work together.",
    ["web-mobile", "developer-tools"],
  ],
  [
    "qads",
    "house",
    ["React", "Core PHP", "MERN"],
    "From requirements to screens",
    "On BillPro360, I worked with a client’s billing process. Qura Properties needed a different flow for browsing and managing real estate listings.",
    "Connecting the interfaces",
    "I built React screens and PHP server logic. My MERN work also connected React to Node.js and Express services backed by MongoDB.",
    ["backend-data", "web-mobile"],
  ],
  [
    "inetzz",
    "coding",
    ["HTML", "CSS"],
    "Web fundamentals",
    "I used HTML to give each page a clear structure and CSS to control layout, spacing and typography during my internship in Chennai.",
    "What carried forward",
    "Those fundamentals still inform how I break down a React screen into smaller pieces and decide which content belongs together.",
    ["web-mobile"],
  ],
];
export const companies = info.map(
  ([slug, pose, tags, first, detail, second, insight, related], i) => {
    const [date, role, title, summary] = roles[i];
    return {
      slug,
      pose,
      date,
      role,
      title,
      summary,
      tags,
      first,
      detail,
      second,
      insight,
      related,
    };
  },
);
