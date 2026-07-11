import { profile } from "./profile";
import { socialLinks } from "./socials";

export const contact = {
  email: profile.email,
  phone: profile.phone,
  location: profile.location,
  timezone: profile.timezone,
  formEndpoint: "/api/contact",
  receiverConfigured: false,
  setupNote:
    "Set CONTACT_RECEIVER_EMAIL and connect an email provider in src/app/api/contact/route.ts before collecting production messages.",
  socials: socialLinks,
};
