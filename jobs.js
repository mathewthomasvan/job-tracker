const jobs = [
  {
    title: "Environmental Assessment Specialist",
    company: "PGL Environmental Consultants",
    location: "Vancouver, BC",
    category: "Assessment",
    tier: 1,
    postingDate: "2026-04-20",
    closingDate: "2026-05-05",
    link: "https://example.com/pgl-eia-specialist",
    seniority: "Junior/Intermediate",
    whyFit: "Directly aligned with environmental assessment, management, and A.Ag → P.Ag trajectory.",
    redFlags: [],
    status: "active"
  },
  {
    title: "Environmental Management Coordinator",
    company: "Urban Systems",
    location: "Vancouver, BC",
    category: "Management",
    tier: 1,
    postingDate: "2026-04-18",
    closingDate: "2026-05-10",
    link: "https://example.com/urban-env-mgmt-coord",
    seniority: "Junior/Intermediate",
    whyFit: "Environmental management + planning support in a multidisciplinary consulting environment.",
    redFlags: [],
    status: "active"
  },
  {
    title: "Environmental Planner",
    company: "EcoPlan International",
    location: "Vancouver, BC",
    category: "Planning",
    tier: 1,
    postingDate: "2026-04-15",
    closingDate: "2026-05-01",
    link: "https://example.com/ecoplan-env-planner",
    seniority: "Intermediate",
    whyFit: "Strong MGEM alignment: planning, policy, and environmental decision-making.",
    redFlags: [],
    status: "active"
  },
  {
    title: "Environmental Data Analyst",
    company: "Hatfield Consultants",
    location: "North Vancouver, BC",
    category: "Data",
    tier: 3,
    postingDate: "2026-04-22",
    closingDate: "2026-05-12",
    link: "https://example.com/hatfield-data-analyst",
    seniority: "Junior/Intermediate",
    whyFit: "Environmental data + analysis, aligned with your geospatial and management interests.",
    redFlags: [],
    status: "active"
  },
  {
    title: "Environmental Coordinator (Construction Monitor)",
    company: "Random Firm",
    location: "Squamish, BC",
    category: "Management",
    tier: 0,
    postingDate: "2026-04-19",
    closingDate: "2026-04-30",
    link: "https://example.com/field-tech-trap",
    seniority: "Tech",
    whyFit: "NOT a fit – field-heavy construction monitoring.",
    redFlags: ["Field technician", "Construction monitoring", "Remote/field-heavy"],
    status: "excluded"
  }
];

const excludedJobs = jobs
  .filter(j => j.status === "excluded")
  .map(j => ({
    title: j.title,
    company: j.company,
    reason: j.redFlags.join(", ") || "Not aligned with environmental management lane"
  }));
