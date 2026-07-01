export type ServiceSlide = {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  readMoreHref: string;
};

export type Accreditation = {
  id: string;
  image: string;
  imageAlt: string;
  caption: string;
};

export type AccreditationPage = {
  id: string;
  items: Accreditation[];
};

/** Each carousel page shows exactly 6 logos in a 3×2 grid. */
export const ITEMS_PER_ACCREDITATION_PAGE = 6;

export const serviceSlides: ServiceSlide[] = [
  {
    id: "wellness-centre",
    label: "OUR SERVICES",
    title: "Wellness Centre",
    description: "Offering health screenings for early detection and wellness",
    image: "/images/wellness-centre.png",
    imageAlt: "Sunway Medical Wellness Centre reception area",
    readMoreHref: "/services/wellness-centre",
  },
  {
    id: "accident-emergency",
    label: "OUR SERVICES",
    title: "Accident & Emergency Department",
    description:
      "24/7 emergency care supported by multi-specialty experts and advanced facilities",
    image: "/images/accident-emergency.png",
    imageAlt: "Sunway Medical Centre ambulance and emergency care team",
    readMoreHref: "/services/accident-emergency",
  },
  {
    id: "centres-of-excellence",
    label: "OUR SERVICES",
    title: "Centres of Excellence",
    description:
      "Expert care through specialised centres tailored to meet every patient's needs",
    image: "/images/centres-of-excellence.png",
    imageAlt: "Doctor examining a young patient with family at Sunway Medical Centre",
    readMoreHref: "/services/centres-of-excellence",
  },
  {
    id: "stroke-centre",
    label: "OUR SERVICES",
    title: "Stroke Centre",
    description:
      "Advanced care and expert support for the rescue and recovery of stroke patients",
    image: "/images/stroke-centre.png",
    imageAlt: "Doctor caring for an elderly stroke patient at Sunway Medical Centre",
    readMoreHref: "/services/stroke-centre",
  },
];

export const accreditationPages: AccreditationPage[] = [
  {
    id: "accreditations",
    items: [
      {
        id: "jci",
        image: "/images/accreditations/jci-gold-seal.png",
        imageAlt: "Joint Commission International Gold Seal of Approval",
        caption:
          "Joint Commission International's Gold Seal of Approval for Hospital Accreditation",
      },
      {
        id: "achs",
        image: "/images/accreditations/achs-international.png",
        imageAlt: "ACHS International accreditation",
        caption: "Australian Council on Healthcare Standards (ACHS) International",
      },
      {
        id: "msqh",
        image: "/images/accreditations/msqh.png",
        imageAlt: "MSQH Accredited Hospital",
        caption: "Malaysian Society for Quality in Health (MSQH)",
      },
      {
        id: "cap",
        image: "/images/accreditations/cap-accreditation.png",
        imageAlt: "CAP Accredited laboratory",
        caption:
          "College of American Pathologists (CAP) Accreditation – Special Haematology Lab",
      },
      {
        id: "iso-45001",
        image: "/images/accreditations/iso-45001-sirim.png",
        imageAlt: "ISO 45001 by SIRIM QAS International",
        caption: "ISO 45001 by SIRIM QAS International",
      },
      {
        id: "standards-malaysia",
        image: "/images/accreditations/standards-malaysia.png",
        imageAlt: "Standards Malaysia Accredited",
        caption: "MS ISO 15189: 2007 by Standards Malaysia",
      },
    ],
  },
  {
    id: "awards",
    items: [
      {
        id: "worlds-best-hospitals",
        image: "/images/awards/worlds-best-hospitals.png",
        imageAlt: "Newsweek World's Best Hospitals",
        caption: "Newsweek's World's Best Hospitals",
      },
      {
        id: "asias-top-private",
        image: "/images/awards/asias-top-private-hospitals.png",
        imageAlt: "Newsweek Asia's Top Private Hospitals and Clinic",
        caption: "Newsweek's Asia's Top Private Hospitals and Clinic",
      },
      {
        id: "best-specialized",
        image: "/images/awards/best-specialized-hospitals-asia-pacific.png",
        imageAlt: "Newsweek Best Specialized Hospitals Asia Pacific",
        caption: "Newsweek's Best Specialized Hospitals Asia Pacific",
      },
      {
        id: "worlds-best-smart",
        image: "/images/awards/worlds-best-smart-hospital.png",
        imageAlt: "Newsweek World's Best Smart Hospital",
        caption: "Newsweek's World's Best Smart Hospital",
      },
      {
        id: "healthcare-asia",
        image: "/images/awards/healthcare-asia-awards.png",
        imageAlt: "Healthcare Asia Awards",
        caption: "Healthcare Asia Awards",
      },
      {
        id: "health-wellness-brand",
        image: "/images/awards/malaysia-health-wellness-brand-awards.png",
        imageAlt: "Malaysia Health & Wellness Brand Awards",
        caption: "Malaysia Health & Wellness Brand Awards",
      },
    ],
  },
];

export const sectionIntro =
  "Sunway Medical Centre, Sunway City is committed in being a world-class health care organisation of choice. We strongly believe that operational excellence and patients' safety form an integral part in meeting and exceeding our customers' expectations.";

export const sectionStyles = {
  panelBg: "#F3F3F3",
  gold: "#B59A6D",
  teal: "#76D1D1",
  tealDark: "#65C4C4",
  heading: "#333333",
  paragraph: "#8E8E8E",
  label: "#666666",
  fontSerif: "var(--font-technology-serif), Georgia, serif",
  fontSans: "var(--font-technology-sans), sans-serif",
  fontBody: "var(--font-technology-body), Poppins, sans-serif",
} as const;
