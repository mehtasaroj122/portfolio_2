import { contact } from "./contact";
import { education, journey } from "./education";
import { navigation } from "./navigation";
import { projects } from "./projects";
import { defaultSeo } from "./seo";
import { services } from "./services";
import { skillGroups, currentlyLearning } from "./skills";
import { profile } from "./profile";
import { socialLinks } from "./socials";

export const portfolio = {
  profile,
  navigation,
  socialLinks,
  projects,
  skills: skillGroups,
  education,
  journey,
  services,
  contact,
  currentLearning: currentlyLearning,
  seo: defaultSeo,
};
