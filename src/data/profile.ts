export const profile = {
  name: "Saroj Kumar Mehta",
  shortName: "Saroj Mehta",
  role: "Android & Web Developer",
  location: "Nepal",
  availability: "Available for internships, freelance projects, and developer opportunities",
  summary:
    "Diploma in Information Technology student building responsive websites, Android applications, and practical full-stack digital systems.",
  intro:
    "I enjoy turning real operational problems into clean, usable software. My work focuses on readable interfaces, structured data, and systems that are simple enough to maintain after launch.",
  email: "your.email@example.com",
  phone: "Add phone number",
  image: "/images/image.png",
  cv: "/documents/saroj_cv.pdf",
  cvLabel: "Download CV",
  timezone: "Asia/Kathmandu",
  formEndpoint: null,
} as const;

export type Profile = typeof profile;
