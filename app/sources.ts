// The IFRS Foundation pages that every fact on this site comes from.
// Each page of the site refers to these by name, so a link only needs
// fixing here if the IFRS Foundation ever moves a page.

export const SOURCES = {
  standardPage: {
    name: "IFRS 18 Presentation and Disclosure in Financial Statements (ifrs.org standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  projectPage: {
    name: "Primary Financial Statements (ifrs.org completed project page)",
    url: "https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/",
  },
  supportingMaterial: {
    name: "IFRS 18 supporting material (ifrs.org)",
    url: "https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html",
  },
  projectSummary: {
    name: "Project Summary: IFRS 18 Presentation and Disclosure in Financial Statements, April 2024 (IFRS Foundation PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  onePage: {
    name: "IFRS 18 on one page (IFRS Foundation PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf",
  },
};

export type Source = { name: string; url: string };
