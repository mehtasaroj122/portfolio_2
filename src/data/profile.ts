export const profile = {
  name: "Saroj Kumar Mehta",
  shortName: "Saroj Mehta",
  role: "Android & Web Developer",
  location: "Nepal",
  availability: "Available for internships, freelance projects, and developer opportunities",
  summary:
    "Diploma in Information Technology student building responsive websites, Android applications, and practical full-stack digital systems.",
  intro:
    "I enjoy turning real academic and user problems into clean, usable software. My work focuses on readable interfaces, structured data, and systems that remain understandable after launch.",
  email: null,
  phone: null,
  image: "/images/image.png",
  cv: "/documents/saroj_cv.pdf",
  cvLabel: "Download CV",
  timezone: "Asia/Kathmandu",
  formEndpoint: null,
} as const;

export type Profile = typeof profile;
