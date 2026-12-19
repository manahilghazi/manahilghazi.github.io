/* ------------------------------------------------------------------
   SITE SETTINGS — the one file to edit when her position changes.
   Change "role" from "PhD Candidate" to "Postdoctoral Fellow" or
   "Assistant Professor" and every page updates.
------------------------------------------------------------------ */
window.SITE = {
  name: "Manahil Ghazi",
  role: "PhD Candidate",
  award: "Fulbright Scholar",
  program: "PhD in Biomedical Sciences, Biochemistry and Molecular Genetics",
  department: "Department of Biochemistry and Molecular Genetics",
  institution: "University of Illinois Chicago, College of Medicine",
  lab: "Hay Lab",
  advisor: "Nissim Hay, PhD",
  advisorUrl: "https://chicago.medicine.uic.edu/bmg/profiles/hay-nissim/",
  location: "Chicago, Illinois",
  defense: "August 2027 (expected)",
  email: "mghaz@uic.edu",

  links: {
    uic: "https://chicago.medicine.uic.edu/bmg/profiles/ghazi-manahil/",
    linkedin: "https://www.linkedin.com/in/manahilghazi",
    scholar: "https://scholar.google.com/citations?user=18QulBUAAAAJ&hl=en",
    orcid: ""      // paste her ORCID URL if she has one
  },

  // LOOK. palette: "teal" | "navy" | "plum" | "rosewood".  headings: "sans" | "serif".
  palette: "teal",
  headings: "sans",
  // true = a "Style" button (bottom right) lets you try the palettes and
  // heading fonts live. Off now that teal and sans are chosen.
  showStylePicker: false,

  // Running logo strip on the home page. "file" is a transparent PNG or SVG
  // in assets/logos/, "h" its display height in pixels. No "file" = plain text.
  logos: [
    { name: "University of Illinois Chicago", file: "uic.png", h: 46, url: "https://www.uic.edu" },
    { name: "The Fulbright Program", file: "", url: "https://foreign.fulbrightonline.org" },
    { name: "University of Missouri", file: "missouri.png", h: 40, url: "https://missouri.edu" },
    { name: "Michigan State University", file: "msu.png", h: 64, url: "https://msu.edu" },
    { name: "NUST", file: "nust.png", h: 68, url: "https://nust.edu.pk" },
    { name: "Government College University Lahore", file: "gcu.png", h: 56, url: "https://gcu.edu.pk" },
    { name: "Shaukat Khanum Memorial Cancer Hospital", file: "shaukat-khanum.png", h: 42, url: "https://shaukatkhanum.org.pk" },
    { name: "Nestlé Pakistan", file: "nestle.png", h: 62, url: "https://www.nestle.pk" }
  ],

  photo: "assets/img/portrait.jpg",   // 4:5 portrait; the placeholder is still in assets/img/
  cvPdf: "assets/docs/Manahil-Ghazi-CV.pdf",    // every "View CV" button opens this file

  // true = placeholder copy is highlighted so she can see what to replace.
  // Set to false before the site goes public.
  showDraftMarks: true,

  // Hidden pages. Turn on when she needs them.
  pages: { teaching: false, lab: false },

  // Rotating "Currently ..." line on the home page. Each line finishes the
  // sentence "Currently ...". Keep them short (about 60 characters) and to
  // three or four lines; remove any that go out of date.
  currently: [
    "studying Akt1 and Akt2 in liver fibrosis and liver cancer",
    "working with mouse models of fatty-liver disease",
    "asking how prostate tumours resist Akt inhibitors",
    "preparing to defend my PhD in August 2027"
    // When she is ready to say so publicly, add:
    // "looking for a postdoctoral position from late 2027"
  ],

  updated: "December 2026"
};
