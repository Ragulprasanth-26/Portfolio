import { skills } from "../data";
export const examples = [
  [
    "JavaScript & TypeScript",
    "I use TypeScript and JavaScript to develop the EJ2 PDF library. At Qads, I used PHP and SQL to connect web applications to stored data.",
  ],
  [
    "Qura Properties",
    "I built React screens for browsing and managing listings. Bootstrap handled the layout, and the interface connected to a PHP backend.",
  ],
  [
    "From form to database",
    "On Qura Properties, I connected React screens to PHP and MySQL. On MERN projects, I used Node.js and Express to store and retrieve data in MongoDB.",
  ],
  [
    "Inside the EJ2 PDF library",
    "I work on reading and generating PDF files, adding annotations, and supporting encryption and digital signatures. I also investigate defects in how the library processes documents.",
  ],
  [
    "Working with a team",
    "I use Git to track code changes, GitHub and Azure DevOps to collaborate on development, and Postman to inspect API requests and responses.",
  ],
  [
    "Reusable agent skills",
    "I turn recurring tasks into step-by-step instructions for an AI agent. A skill describes what information the agent needs, what steps to follow and what the result should contain.",
  ],
];
const topics = [
  [
    "languages",
    "coding",
    "I use TypeScript to describe the objects a PDF library works with. PHP and SQL serve a different purpose in my web projects, connecting a user action to stored information.",
    "projects/ej2-pdf",
  ],
  [
    "web-mobile",
    "house",
    "For a property site, the same listing information appears in several places. Thinking about what belongs in a reusable component helps me keep the browsing experience consistent.",
    "projects/qura-properties",
  ],
  [
    "backend-data",
    "coding",
    "I think through the entire request, from the fields sent by a screen to the response the user sees. This helps me narrow down which layer to check when something goes wrong.",
    "experience/qads",
  ],
  [
    "pdf-engineering",
    "document",
    "An annotation adds information to a page. Encryption controls access to the file. A digital signature lets a reader check signed content. These features rely on understanding how a PDF stores its objects.",
    "projects/ej2-pdf",
  ],
  [
    "developer-tools",
    "cube",
    "When I investigate an API issue, I can use Postman to examine the request independently of the screen. Git then lets me review exactly what changed in the code.",
    "experience/syncfusion",
  ],
  [
    "ai-agents",
    "cube",
    "For example, a project review skill could ask for the project files, identify the main components and return a short list of findings. Breaking the process into explicit steps makes the results easier to review.",
    null,
  ],
];
export const skillPages = topics.map(([slug, pose, insight, related], i) => ({
  slug,
  pose,
  title: skills[i][0],
  tags: skills[i][1].split(", "),
  summary: examples[i][1],
  first: examples[i][0],
  insight,
  related,
}));
