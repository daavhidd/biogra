/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROFILE CONFIG — single source of truth for the biography site.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Edit this file to change the person's identity, hero, about text, gallery,
 *  timeline, achievements, publications, and contact details.
 *
 *  The list sections (Timeline / Achievements / Publications) can ALSO be managed
 *  through the admin dashboard: create a "journal" whose name matches the
 *  `journalName` below and add articles under it. When the backend returns
 *  entries for a section, they REPLACE the sample data here. Until then, the
 *  hardcoded sample data below is shown so the site always looks complete.
 *
 *  Images use Unsplash (external URLs). Swap them for your own hosted images or
 *  local imports from src/assets/images when you have the real photos.
 */

const IMG = {
  portrait:
    "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=900&q=80&auto=format&fit=crop",
  lecture:
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80&auto=format&fit=crop",
  conference:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&auto=format&fit=crop",
  classroom:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=80&auto=format&fit=crop",
  students:
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=900&q=80&auto=format&fit=crop",
  library:
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=80&auto=format&fit=crop",
};

// Build a Google Scholar search link for a publication title (works as a real,
// non-404 "read more" until you have canonical DOIs to link to).
const scholar = (title) =>
  `https://scholar.google.com/scholar?q=${encodeURIComponent(title)}`;

export const profile = {
  // ── Identity ──────────────────────────────────────────────────────────────
  name: "Professor Ikenna C. Nwosu",
  title: "Professor of Environmental Chemistry · Researcher · Author",
  tagline:
    "Twenty-five years turning rigorous environmental chemistry into cleaner water and healthier communities across the Niger Delta and beyond.",
  photo: IMG.portrait,
  location: "Uturu, Abia State, Nigeria",

  // ── About ────────────────────────────────────────────────────────────────
  about: [
    "Professor Ikenna Chukwuemeka Nwosu is a Professor of Environmental Chemistry at Abia State University, Uturu, where he has spent more than two decades studying the chemistry of Nigeria's water systems. His work sits at the intersection of analytical chemistry, public health, and environmental policy.",
    "His research group focuses on heavy-metal contamination, water-quality monitoring, and low-cost remediation — including the use of agricultural waste as adsorbents and native wetland plants to recover oil-impacted soils. Much of this work has directly informed community water-safety interventions in Abia and the wider south-east.",
    "Beyond the laboratory, Professor Nwosu is a dedicated mentor who has supervised dozens of postgraduate scientists, and a frequent voice in national conversations on environmental sustainability and responsible industry.",
  ],

  facts: [
    { label: "Field", value: "Environmental Chemistry" },
    { label: "Based in", value: "Uturu, Abia State" },
    { label: "Experience", value: "25+ years" },
    { label: "Focus", value: "Water quality & remediation" },
  ],

  // ── Gallery ────────────────────────────────────────────────────────────────
  gallery: [
    { src: IMG.lecture, caption: "Delivering the annual faculty keynote" },
    { src: IMG.conference, caption: "International Conference on Environmental Science" },
    { src: IMG.classroom, caption: "With undergraduate chemistry students" },
    { src: IMG.students, caption: "Mentoring the next generation of scientists" },
    { src: IMG.library, caption: "Research & scholarship" },
    { src: IMG.portrait, caption: "In the department" },
  ],

  // ── Contact ────────────────────────────────────────────────────────────────
  contact: {
    email: "i.nwosu@absu.edu.ng",
    phone: "",
    socials: [
      { label: "Google Scholar", url: "https://scholar.google.com" },
      { label: "ResearchGate", url: "https://www.researchgate.net" },
      { label: "ORCID", url: "https://orcid.org" },
      { label: "LinkedIn", url: "https://www.linkedin.com" },
    ],
  },

  // ── Sections (backend mapping) ──────────────────────────────────────────────
  // `journalName` = the journal record that backs each section in the dashboard.
  sections: {
    timeline: {
      journalName: "Timeline",
      heading: "Journey",
      subheading: "Milestones that shaped the path",
    },
    achievements: {
      journalName: "Achievements",
      heading: "Achievements & Awards",
      subheading: "Recognitions and defining accomplishments",
    },
    publications: {
      journalName: "Publications",
      heading: "Publications & Works",
      subheading: "Selected papers and research contributions",
    },
  },

  // ── Sample content (shown until the backend has entries) ────────────────────
  sampleTimeline: [
    {
      year: "1996",
      title: "B.Sc. Chemistry — University of Nigeria, Nsukka",
      description:
        "Graduated with First Class Honours, laying the foundation for a career in analytical and environmental chemistry.",
    },
    {
      year: "1999",
      title: "M.Sc. Analytical Chemistry — University of Ibadan",
      description:
        "Focused on trace-metal analysis in natural waters using atomic absorption spectroscopy.",
    },
    {
      year: "2004",
      title: "Ph.D. Environmental Chemistry — University of Ibadan",
      description:
        "Doctoral research on the fate and transport of heavy metals in tropical river systems.",
    },
    {
      year: "2005",
      title: "Lecturer, Abia State University",
      description:
        "Joined the Department of Chemistry, beginning a long career in teaching and research at Uturu.",
    },
    {
      year: "2012",
      title: "Fulbright Visiting Scholar — Michigan State University",
      description:
        "Conducted collaborative research on water-quality modelling and low-cost remediation technologies.",
    },
    {
      year: "2016",
      title: "Promoted to Full Professor",
      description:
        "Appointed Professor of Environmental Chemistry in recognition of sustained research output and impact.",
    },
    {
      year: "2020",
      title: "Director, Centre for Environmental Research & Sustainability",
      description:
        "Established a multidisciplinary centre coordinating environmental monitoring across the region.",
    },
    {
      year: "2023",
      title: "Elected Fellow, Chemical Society of Nigeria",
      description:
        "Honoured for outstanding contributions to environmental analytical chemistry in Nigeria.",
    },
  ],

  sampleAchievements: [
    {
      title: "Fellow, Chemical Society of Nigeria (FCSN)",
      description:
        "Elected in 2023 for distinguished contributions to environmental analytical chemistry.",
    },
    {
      title: "TETFund National Research Fund Grant",
      description:
        "Principal investigator on a multi-year study of heavy-metal contamination in south-eastern waterways.",
    },
    {
      title: "Best Researcher, ABSU (2019 & 2022)",
      description:
        "Recognised twice by the university for research productivity and community impact.",
    },
    {
      title: "90+ Peer-Reviewed Publications",
      description:
        "Author and co-author across leading environmental and analytical chemistry journals.",
    },
    {
      title: "Fulbright Visiting Scholar",
      description:
        "Selected for collaborative research at Michigan State University (2012).",
    },
    {
      title: "35+ Postgraduates Mentored",
      description:
        "Supervised M.Sc. and Ph.D. scientists now working across academia and industry.",
    },
  ],

  samplePublications: [
    {
      title:
        "Heavy Metal Speciation and Health Risk Assessment of Boreholes in Aba Metropolis",
      authors: "Nwosu, I.C., Eze, O.K., & Adeyemi, T.",
      venue: "Environmental Monitoring and Assessment",
      year: "2023",
      get link() {
        return scholar(this.title);
      },
    },
    {
      title:
        "Phytoremediation Potential of Native Wetland Species for Crude-Oil-Impacted Soils",
      authors: "Nwosu, I.C., & Okoro, N.",
      venue: "Chemosphere",
      year: "2021",
      get link() {
        return scholar(this.title);
      },
    },
    {
      title:
        "Seasonal Variation of Physicochemical Parameters in the Imo River",
      authors: "Nwosu, I.C., Umeh, C., & Ibe, F.",
      venue: "Journal of Environmental Chemistry",
      year: "2019",
      get link() {
        return scholar(this.title);
      },
    },
    {
      title: "Adsorption of Lead(II) Using Modified Cassava-Peel Biochar",
      authors: "Nwosu, I.C., & Uche, B.",
      venue: "Water, Air, & Soil Pollution",
      year: "2018",
      get link() {
        return scholar(this.title);
      },
    },
    {
      title:
        "Assessment of Groundwater Quality Around Solid-Waste Dumpsites in Umuahia",
      authors: "Nwosu, I.C.",
      venue: "African Journal of Environmental Science and Technology",
      year: "2016",
      get link() {
        return scholar(this.title);
      },
    },
  ],
};

export default profile;
