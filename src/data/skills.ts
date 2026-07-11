export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces that stay readable, responsive, and easy to navigate.",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Android",
    description: "Mobile app foundations with attention to screens, flows, and data handling.",
    skills: ["Android", "Java", "Kotlin basics", "XML layouts", "Mobile UI"],
  },
  {
    title: "Backend & Data",
    description: "Structured application logic for useful systems and admin workflows.",
    skills: ["Node.js basics", "PHP basics", "MySQL", "Database design", "CRUD systems"],
  },
  {
    title: "Tools",
    description: "Practical development workflow for building, debugging, and shipping.",
    skills: ["Git", "GitHub", "VS Code", "Figma basics", "Responsive testing"],
  },
];

export const currentlyLearning = [
  "React",
  "Next.js",
  "Advanced Laravel",
  "Mobile application architecture",
  "API design",
  "UI animation",
  "Deployment",
  "Software testing",
];
