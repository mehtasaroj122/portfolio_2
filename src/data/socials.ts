import { Code2, Mail, UserRound, type LucideIcon } from "lucide-react";

export type SocialLink = {
  label: string;
  href: string | null;
  icon: LucideIcon;
  unavailableLabel: string;
};

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: null,
    icon: Code2,
    unavailableLabel: "GitHub URL needed",
  },
  {
    label: "LinkedIn",
    href: null,
    icon: UserRound,
    unavailableLabel: "LinkedIn URL needed",
  },
  {
    label: "Email",
    href: null,
    icon: Mail,
    unavailableLabel: "Email address needed",
  },
];
