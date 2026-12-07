
export type Link = { label: string; href: string };

export type CollageTile =
  | { kind: "text"; tone: "navy" | "gold" | "sand" | "ink"; label?: string; text: string; tall?: boolean }
  | { kind: "photo"; src: string | null; alt: string; fallback: "eagle" | "outlier" | "path"; tall?: boolean };

export type Config = {
  domain: string;
  siteUrl: string;
  emails: { general: string; pitch: string; investor: string };
  chequeSize: string | null;
  responseDays: number | null;
  entity: { legalName: string | null; cin: string | null; address: string | null; mapUrl: string | null };
  grievanceOfficer: { name: string | null; email: string };
  social: { linkedin: string | null; x: string | null; instagram: string | null };
  web3formsKeys: { pitch: string | null; investor: string | null };
};

export type Seo = { title: string; description: string };

export type NumberedItem = {
  label: string;
  title: string;
  body: string;
  specifics?: string[];
};

export type Stage = {
  code: string;
  name: string;
  timing: string | null;
  body: string;
};

export type Commitment = { title: string; body: string };

export type Faq = { q: string; a: string };

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  photo: string | null;
  bio: string;
  background: string[];
  linkedin: string | null;
  email: string | null;
  quote: string | null;
};

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "url" | "textarea" | "select";
  required: boolean;
  placeholder?: string;
  options?: string[];
  help?: string;
  wide?: boolean;
};

export type FormCopy = {
  title: string;
  intro: string;
  fields: FormField[];
  consent: string;
  submit: string;
  success: { title: string; body: string };
  error: string;
  fallback: string;
};

export type Site = {
  config: Config;
  brand: { name: string; shortName: string; tagline: string };
  nav: Link[];
  footer: {
    blurb: string;
    signoff: string;
    disclaimer: string;
    columns: { title: string; links: Link[] }[];
  };

  home: {
    seo: Seo;
    hero: {
      eyebrow: string;
      headline: string;
      sub: string;
      primaryCta: Link;
      secondaryCta: Link;
      boardingStrip: { label: string; value: string }[];
    };
    letter: { label: string; title: string; paragraphs: string[]; signoff: string; signature: string };
    film: { label: string; title: string; caption: string };
    collage: {
      label: string;
      tiles: CollageTile[];
    };
    pillars: { label: string; title: string; items: { label: string; line: string }[] };
    teamSection: { label: string; title: string; lead: string };
    firstTimers: {
      label: string;
      title: string;
      intro: string;
      rows: { problem: string; answer: string; link?: Link }[];
    };
    offer: { label: string; title: string; intro: string; items: NumberedItem[] };
    sectors: { label: string; title: string; intro: string; items: NumberedItem[] };
    process: { label: string; title: string; intro: string; stages: Stage[] };
    commitments: { label: string; title: string; intro: string; items: Commitment[] };
    teamTeaser: { label: string; title: string; body: string; cta: Link };
    faq: { label: string; title: string; items: Faq[] };
    closing: {
      founders: { title: string; body: string; cta: Link };
      investors: { title: string; body: string; cta: Link };
    };
  };

  founders: {
    seo: Seo;
    hero: { eyebrow: string; headline: string; sub: string; termsLink: Link };
    getTiles: CollageTile[];
    howItWorks: { label: string; title: string; stages: Stage[] };
    whoWeBack: { label: string; title: string; items: NumberedItem[] };
    notFor: { label: string; title: string; items: string[] };
    whatYouGet: { label: string; title: string; items: NumberedItem[] };
    form: FormCopy;
    faq: { label: string; title: string; items: Faq[] };
  };

  investors: {
    seo: Seo;
    hero: { eyebrow: string; headline: string; sub: string };
    howItWorks: { label: string; title: string; items: NumberedItem[] };
    whoFor: { label: string; title: string; items: string[] };
    risk: { label: string; title: string; paragraphs: string[] };
    form: FormCopy;
  };

  ourTerms: {
    seo: Seo;
    hero: { eyebrow: string; headline: string; sub: string };
    glance: {
      label: string;
      title: string;
      rows: { term: string; value: string | null; source?: "chequeSize" | "responseDays" }[];
    };
    never: { label: string; title: string; items: { text: string; confirmed: boolean }[] };
    glossary: { label: string; title: string; intro: string; items: { term: string; meaning: string }[] };
    documents: { label: string; title: string; body: string; termSheetUrl: string | null; shaUrl: string | null };
    disclaimer: string;
    cta: Link;
  };

  partnersBacked: {
    label: string;
    note: string;
    companies: {
      name: string;
      url: string | null;
      logo: { src: string; width: number; height: number; scale?: number } | null;
      sectors?: string[];
    }[];
  };

  team: {
    seo: Seo;
    hero: { eyebrow: string; headline: string; sub: string };
    members: TeamMember[];
    hiringNote: string | null;
  };

  legal: {
    privacy: LegalDoc;
    terms: LegalDoc;
    disclaimer: LegalDoc;
  };
};

export type LegalBlock = string | { sub: string } | { list: string[] } | { alpha: string[] } | { clauses: string[] };

export type LegalDoc = {
  seo: Seo;
  title: string;
  updated: string;
  intro?: LegalBlock[];
  sections: { heading: string; body: LegalBlock[] }[];
};
