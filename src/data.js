export const github = "https://github.com/Ragulprasanth-26";
export const email = "ragulprasanthwork@gmail.com";
export const work = [
  {
    name: "EJ2 PDF Library",
    org: "Syncfusion",
    type: "Professional",
    art: "pdf",
    tags: ["TypeScript", "JavaScript", "EJ2"],
    text: "I build features that read, generate and annotate PDFs in JavaScript applications.",
    detail:
      "I work with PDF syntax and the way documents are represented in memory. My contributions include encryption and digital signature support. When a bug is reported, I trace the behavior to the relevant library code and coordinate the fix with my team.",
    url: "https://document.syncfusion.com/demos/javascriptpdf/default#/bootstrap5",
    cta: "Explore demos",
  },
  {
    name: "Qura Properties",
    org: "Qads",
    type: "Professional",
    art: "qura",
    tags: ["React", "PHP", "MySQL", "Bootstrap"],
    text: "A real estate platform for browsing, publishing and managing property listings.",
    detail:
      "I built React screens for the property catalog and connected them to a PHP backend and MySQL database. The application lets users browse available properties and manage the listings they publish.",
    url: "https://quraproperties.in/",
    repo: github + "/Qura_properties",
  },
  {
    name: "BillPro360",
    org: "Qads",
    type: "Professional",
    tags: ["Billing", "Web application"],
    text: "Custom billing software for a client’s invoicing workflow.",
    detail:
      "I worked on the web application at Qads, translating the client’s billing requirements into the screens and application logic used to prepare invoices.",
  },
  ...[
    ["Flarans Diva Naturals", "flaransdivanaturals.com"],
    ["Kendrix Pharma", "kendrixpharma.com"],
    ["Vivisha Boutique", "www.vivishaboutique.com"],
    ["SM Lodge & SM Mahal", "smlodgeandsmmahal.in"],
  ].map(([name, host]) => ({
    name,
    org: "We3x Technologies",
    type: "We3x",
    url: "https://" + host + "/",
    text: host,
  })),
  {
    name: "Smart Drip Monitoring System",
    org: "College project",
    type: "College",
    tags: ["Bluetooth", "Team lead", "₹1 lakh funding"],
    text: "Wireless infusion monitoring from a central nurses’ station.",
    detail:
      "I led the team and wrote code to measure infusion rates and detect empty bags. Multiple devices sent data to a single monitor so staff could track several infusions. The project received ₹1 lakh through the UBA portal.",
  },
  {
    name: "Smart Travel System",
    org: "College project",
    type: "College",
    tags: ["OpenCV", "ESP", "Wi-Fi"],
    text: "A driver alert system for upcoming turns.",
    detail:
      "Our system used sensor readings to estimate the distance to a turn and the curvature of the road. I worked on processing the readings with ESP firmware and transmitting alerts over Wi-Fi.",
  },
];
export const roles = [
  [
    "Nov 2025 – Present",
    "Software Engineer",
    "Syncfusion",
    "I work on the EJ2 PDF library, building document processing features in TypeScript and JavaScript and investigating reported defects across parsing, annotations and security.",
  ],
  [
    "Aug 2026 – Present",
    "Co-Founder & CTO",
    "We3x Technologies & We3x Institute",
    "I joined Syncfusion as a software engineer in November 2025. In August 2026, I co-founded We3x with two friends while continuing in that role. At We3x, I help decide what we build for local clients and how we teach students.",
  ],
  [
    "Sep 2025 – Nov 2025",
    "Web Developer",
    "Qads · Karaikudi",
    "I developed custom billing, property and e-commerce applications using React, core PHP and the MERN stack.",
  ],
  [
    "Jun 2024 – Aug 2024",
    "Web Development Intern",
    "Inetzz Technology · Chennai",
    "I built web pages with HTML and CSS, focusing on layout and content structure.",
  ],
];
export const skills = [
  ["Languages", "TypeScript, JavaScript, PHP, Java, SQL"],
  ["Web & mobile", "React, React Native, HTML, CSS, Tailwind CSS, Bootstrap"],
  ["Backend & data", "Node.js, Express, MongoDB, MySQL"],
  [
    "PDF engineering",
    "Parsing, Generation, Annotations, Encryption, Digital signatures",
  ],
  ["Developer tools", "Git, GitHub, Azure DevOps, Postman"],
  ["AI agents", "Agent development, Skill writing, Task planning"],
];
export const external = { target: "_blank", rel: "noopener noreferrer" };
