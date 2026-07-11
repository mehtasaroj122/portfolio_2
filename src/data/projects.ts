export type ProjectStatus = "Featured" | "Available" | "In progress" | "Planned";
export type ProjectLabel = "Personal Project" | "Academic Project" | "Practice Project" | "In Progress";

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  status: ProjectStatus;
  label: ProjectLabel;
  published: boolean;
  summary: string;
  problem: string;
  solution: string;
  audience: string[];
  roles: string[];
  features: string[];
  adminCapabilities: string[];
  staffCapabilities: string[];
  studentCapabilities: string[];
  technologies: string[];
  authentication: string[];
  workflows: string[];
  contribution: string[];
  challenges: { challenge: string; solution: string }[];
  architecture: string[];
  databaseConcepts: string[];
  responsiveDesign: string[];
  mobileSupport: string[];
  screenshots: { title: string; image: string | null; description: string }[];
  lessonsLearned: string[];
  futureImprovements: string[];
  image: string | null;
  demoUrl: string | null;
  sourceUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: "library-management-system",
    title: "Library Management System",
    eyebrow: "Main case study",
    status: "Featured",
    label: "Academic Project",
    published: true,
    summary:
      "A complete academic system direction for organizing library records, users, books, issue flows, web portals, and mobile workflows through structured interfaces.",
    problem:
      "Manual library workflows can make it difficult to track books, users, availability, issue history, and administrative updates consistently.",
    solution:
      "Present a focused digital system with clear user roles, searchable records, structured book data, and responsive screens for day-to-day library management.",
    audience: ["Library administrators", "Students", "Teachers or staff", "IT evaluators"],
    roles: ["Admin", "Librarian", "Student or member"],
    features: [
      "Book inventory structure",
      "User/member management",
      "Issue and return workflow",
      "Search and filtering",
      "Role-aware dashboard concept",
      "Responsive presentation for desktop and mobile",
    ],
    adminCapabilities: [
      "Manage books, categories, users, staff, and student records",
      "Review issue and return activity",
      "Control role-based access to system areas",
      "Monitor core library workflows from a dashboard",
    ],
    staffCapabilities: [
      "Search and update book records",
      "Assist with issue and return workflows",
      "Review student/member details needed for library tasks",
      "Maintain day-to-day operational records",
    ],
    studentCapabilities: [
      "Browse or search available books",
      "View personal library-related information",
      "Use mobile-friendly flows for selected student tasks",
      "Understand book status without needing admin access",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "REST API concepts", "Android", "Tailwind CSS", "JavaScript"],
    authentication: [
      "Role-aware authentication planned for administrators, staff members, and students",
      "Authorization boundaries keep admin actions separate from staff and student workflows",
      "Protected dashboard areas prevent direct access to role-specific pages",
    ],
    workflows: [
      "Admin creates and maintains books, users, and system records",
      "Staff supports book issue and return activities",
      "Students access relevant library information through web or mobile-friendly views",
      "Records connect users, books, and issue history for traceable library operations",
    ],
    contribution: [
      "Project planning and interface structure",
      "Feature mapping for library workflows",
      "Database entity planning",
      "Responsive UI presentation",
      "Mobile-support direction",
    ],
    challenges: [
      {
        challenge: "Keeping the workflow understandable for non-technical users.",
        solution:
          "Separate actions into predictable dashboard areas: books, users, issue records, and account actions.",
      },
      {
        challenge: "Representing book availability without unnecessary complexity.",
        solution: "Use simple status states and searchable records before adding advanced automation.",
      },
      {
        challenge: "Planning for mobile support while keeping admin screens usable.",
        solution:
          "Prioritize readable tables, stacked detail views, and clear primary actions on small screens.",
      },
    ],
    architecture: [
      "Presentation layer for public and admin screens",
      "Application logic for CRUD workflows",
      "Database layer for books, users, issue records, and roles",
      "Optional Android client support for selected user-facing tasks",
    ],
    databaseConcepts: [
      "Books table with title, author, category, status, and identifiers",
      "Users table for students, staff, or members",
      "Issue records connecting books and users",
      "Roles or permissions for administrative access",
    ],
    responsiveDesign: [
      "Dashboard cards collapse into readable stacked sections",
      "Tables shift into summary rows or detail panels on mobile",
      "Primary actions remain visible without crowding the screen",
    ],
    mobileSupport: [
      "Android-friendly user journeys for search, availability, and account views",
      "Mobile web layout for essential library tasks",
      "Future native app support can reuse the same data model",
    ],
    futureImprovements: [
      "Barcode or QR scanning",
      "Fine and due-date reminders",
      "Advanced reports",
      "Role-specific Android screens",
      "Public catalog view",
    ],
    screenshots: [
      {
        title: "Library system interface",
        image: "/projects/library-management-system.png",
        description: "Primary visual supplied for the Library Management System.",
      },
      {
        title: "Dashboard flow placeholder",
        image: null,
        description: "Add an admin dashboard screenshot when the final screen is ready.",
      },
      {
        title: "Mobile workflow placeholder",
        image: null,
        description: "Add Android or mobile portal screenshots when available.",
      },
    ],
    lessonsLearned: [
      "System design improves when roles and permissions are planned before screens are built.",
      "Database structure has a direct effect on how simple or complex library workflows feel.",
      "Responsive admin interfaces need different layouts from public-facing pages.",
      "Testing forms, empty states, and permission boundaries is as important as building the happy path.",
    ],
    image: "/projects/library-management-system.png",
    demoUrl: null,
    sourceUrl: null,
  },
  {
    slug: "responsive-web-interfaces",
    title: "Responsive Web Interfaces",
    eyebrow: "Frontend practice",
    status: "In progress",
    label: "Practice Project",
    published: false,
    summary:
      "A growing set of responsive web screens focused on layout discipline, readable typography, and practical UI states.",
    problem: "Early web projects often look acceptable on desktop but break down on small screens.",
    solution:
      "Create reusable layout patterns that prioritize content hierarchy, spacing, and touch-friendly interactions.",
    audience: ["Small businesses", "Students", "Recruiters"],
    roles: ["Visitor", "Content owner"],
    features: ["Responsive grids", "Reusable sections", "Accessible buttons", "Clean navigation"],
    adminCapabilities: [],
    staffCapabilities: [],
    studentCapabilities: [],
    technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    authentication: [],
    workflows: [],
    contribution: ["Interface planning", "Responsive implementation", "Accessibility checks"],
    challenges: [],
    architecture: ["Component-based frontend", "Centralized content", "Reusable style tokens"],
    databaseConcepts: [],
    responsiveDesign: ["Mobile-first spacing", "Flexible grids", "Readable type scale"],
    mobileSupport: ["Touch-friendly navigation", "No horizontal overflow"],
    screenshots: [],
    lessonsLearned: [],
    futureImprovements: ["Add more documented case studies", "Connect live demos as they become available"],
    image: null,
    demoUrl: null,
    sourceUrl: null,
  },
  {
    slug: "android-learning-lab",
    title: "Android Learning Lab",
    eyebrow: "Mobile learning",
    status: "Planned",
    label: "In Progress",
    published: false,
    summary:
      "A planned collection of small Android screens and flows to document mobile UI practice and app architecture learning.",
    problem: "Mobile learning work is hard to evaluate when it stays hidden in local experiments.",
    solution: "Document selected screens, constraints, and implementation notes as portfolio-ready examples.",
    audience: ["Internship providers", "Developers", "Teachers"],
    roles: ["App user"],
    features: ["Screen studies", "Navigation flows", "Form states", "Data-entry patterns"],
    adminCapabilities: [],
    staffCapabilities: [],
    studentCapabilities: [],
    technologies: ["Android", "Java", "Kotlin basics"],
    authentication: [],
    workflows: [],
    contribution: ["Learning documentation", "UI exploration"],
    challenges: [],
    architecture: ["Native Android screens", "Simple state handling", "Future API integration"],
    databaseConcepts: [],
    responsiveDesign: ["Device-aware screen layouts"],
    mobileSupport: ["Native Android focus"],
    screenshots: [],
    lessonsLearned: [],
    futureImprovements: ["Add screenshots", "Add repository link", "Document architecture decisions"],
    image: null,
    demoUrl: null,
    sourceUrl: null,
  },
];

export const publishedProjects = projects.filter((project) => project.published);
export const featuredProject = publishedProjects[0] ?? projects[0];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug && project.published);
}
