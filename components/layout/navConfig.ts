export type NavItem = {
  label: string;
  href: string;
};

/** Primary navigation links shown in the desktop toolbar and mobile drawer. */
export const primaryNavItems: NavItem[] = [
  { label: "Find a Doctor", href: "/find-a-doctor" },
  { label: "Our Services", href: "/our-services" },
  { label: "Patient Care", href: "/patient-care" },
  { label: "International Patient", href: "/international-patient" },
  { label: "Health Hub", href: "/health-hub" },
  { label: "Highlights", href: "/highlights" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];
