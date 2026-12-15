/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — the one file to edit.
 *
 *  Anything left as an empty string ("") is treated as "not set
 *  yet": the matching button or link stays visible but won't go
 *  anywhere until you fill it in.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Faizaan Ahmed",
  role: "Independent Web Developer",
  location: "Pune, India",
  coordinates: "18.52° N, 73.86° E", // shown in the hero; set to "" to hide
  availability: "Available for projects",

  /* ── Contact ───────────────────────────────────────────── */
  contact: {
    // Your email address, e.g. "name@example.com"
    email: "ahmedfaizaan5432@gmail.com",

    // WhatsApp number in international format, digits only,
    // no "+" or spaces. India example: "919876543210"
    whatsapp: "918261850532",
    whatsappMessage: "Hi Faizaan, I'd like to discuss a project with you.",

    // OPTIONAL: a form endpoint (e.g. a Formspree URL
    // "https://formspree.io/f/xxxxxxx"). When set, the enquiry form
    // sends straight to it. When empty, the form opens the visitor's
    // email app with the message pre-filled (needs `email` above).
    formEndpoint: "https://formspree.io/f/xnpvvwra",
  },

  /* ── Social links (full URLs) ──────────────────────────── */
  social: {
    github: "https://github.com/faizaan2848", // e.g. "https://github.com/your-username"
    linkedin: "https://www.linkedin.com/in/faizaanahmed324657/", // e.g. "https://www.linkedin.com/in/your-name"
    discord: "https://discord.com/users/1470865490242048227"
  },

  /* ── Navigation ────────────────────────────────────────── */
  nav: [
    { label: "Home", id: "home" },
    { label: "Work", id: "work" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ],

  /* ── Selected work ─────────────────────────────────────── */
  // Each project preview inside the browser frame works like this:
  //   1. `screenshot` (e.g. "/screenshots/msbte.png", file in /public) wins if set.
  //   2. Otherwise the real live site is embedded, scaled to fit the frame.
  //   3. Set `livePreview: false` to show a typographic panel instead
  //      (useful if a site refuses to be embedded and you have no screenshot yet).
  projects: [
    {
      id: "msbte-student-assistance",
      name: "MSBTE Student Assistance",
      url: "https://msbtestudentassistance.onrender.com/",
      category: "Education / Web Application",
      description:
        "A student-focused educational platform built to make academic resources, syllabus information and study assistance easier to access.",
      screenshot: "",
    },
    {
      id: "fittrack",
      name: "FitTrack",
      url: "https://faiztrack.netlify.app/",
      category: "Fitness / Web Application",
      description:
        "A fitness-focused web application designed around presenting fitness information and tracking-related functionality.",
      screenshot: "",
    },
  ],

  /* ── About ─────────────────────────────────────────────── */
  about: {
    headline: "A little about me.",
    highlight: "little", // the word shown on the yellow paint swipe
    paragraphs: [
      "I'm Faizaan Ahmed, an 18-year-old web developer from Pune, India. I enjoy turning ideas into functional, well-designed digital experiences.",
      "I work with modern web technologies and AI-assisted development tools to build websites and applications that are both practical and visually polished.",
      "I'm currently open to collaborating with individuals, small businesses and organisations looking to establish or improve their digital presence.",
    ],
  },

  technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Git and GitHub",
    "AI-assisted development",
  ],

  services: [
    "Business websites",
    "Landing pages",
    "Website redesign",
    "Web application development",
    "Custom enquiry interfaces",
  ],
};

/* ── Helpers (no need to edit) ─────────────────────────────── */

// export const emailHref = (subject = "") =>
//   site.contact.email
//     ? `mailto:${site.contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`
//     : "";

export const emailHref = (subject = "Website Development Enquiry") => {
  if (!site.contact.email) return "#";

  const body = `Hello Faizaan,

I visited your portfolio and would like to discuss a website development project.

Business / Organisation Name:
Type of Website:
Project Requirements:
Expected Timeline:

Looking forward to hearing from you.

Regards,
[Your Name]`;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.contact.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};



export const whatsappHref = () =>
  site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
        site.contact.whatsappMessage
      )}`
    : "";
