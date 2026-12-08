/**
 * Shapes of all portfolio content.
 * The actual values live in `src/data/portfolio.ts` — edit that file, not the components.
 */

/** Names of the inline SVG icons available in `src/components/ui/Icon.tsx`. */
export type IconName =
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'briefcase'
  | 'check'
  | 'chevron-down'
  | 'clock'
  | 'close'
  | 'code'
  | 'copy'
  | 'database'
  | 'download'
  | 'external'
  | 'facebook'
  | 'github'
  | 'globe'
  | 'graduation'
  | 'instagram'
  | 'layers'
  | 'layout'
  | 'linkedin'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'moon'
  | 'palette'
  | 'phone'
  | 'send'
  | 'server'
  | 'shield'
  | 'smartphone'
  | 'sparkles'
  | 'star'
  | 'sun'
  | 'telegram'
  | 'terminal'
  | 'user'
  | 'x'
  | 'youtube'
  | 'zap'

/** Brand logos available in `src/components/ui/techLogos.ts`. */
export type TechIconName =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'nodejs'
  | 'postgresql'
  | 'mysql'
  | 'dotnet'
  | 'docker'
  | 'angular'
  | 'php'
  | 'git'
  | 'nginx'
  | 'gitlab'

export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'contact'

export interface SectionConfig {
  id: SectionId
  /** Short label used in the navigation bar and info panel. */
  label: string
  /** Large heading at the top of the section. */
  title: string
  /** One or two sentences under the heading (also shown in the desktop info panel). */
  description: string
}

export interface SiteMeta {
  /** Browser tab title. */
  title: string
  /** Search engine / link preview description. */
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface Profile {
  name: string
  /** Short handle shown in the logo and portrait caption, e.g. "sem.thorne". */
  handle: string
  role: string
  /** Titles that rotate under your name in the hero. The first one is shown by default. */
  roles: string[]
  focus: string
  /** One or two sentences shown in the hero. */
  intro: string
  location: string
  /** IANA time zone name used for the live clock, e.g. "Asia/Phnom_Penh". */
  timezone: string
  email: string
  /** Phone numbers, main one first. Optional — hidden when empty. */
  phones: string[]
  /** Full address shown in the contact section and CV. Optional — `location` is used when empty. */
  address: string
  photo: { src: string; alt: string }
  /** Tech logos that travel around the circle behind the hero photo. Six to ten works best. */
  heroTech: TechIconName[]
  /** Link to your CV (PDF). The "Download CV" buttons are hidden while this is empty. */
  resumeUrl: string
  availability: {
    isAvailable: boolean
    /** Short status, e.g. "Available for work". */
    label: string
    /** Longer status sentence used in the contact section. */
    message: string
  }
  stats: Stat[]
}

export interface Highlight {
  icon: IconName
  title: string
  text: string
}

export interface Fact {
  label: string
  value: string
}

export interface AboutContent {
  paragraphs: string[]
  highlights: Highlight[]
  facts: Fact[]
  /** The code window shown beside your bio. */
  code: { fileName: string; snippet: string }
}

export type SkillLevel = 'Core Mastery' | 'Advanced' | 'Proficient'

export interface Skill {
  name: string
  level: SkillLevel
  /** Featured skills appear in the default "Featured" filter. */
  featured?: boolean
}

export interface SkillCategory {
  id: string
  title: string
  icon: IconName
  skills: Skill[]
}

export type ProjectStatus = 'Production' | 'Active Development' | 'Completed' | 'Private'

/** Built-in illustrated previews used when a project has no screenshot. */
export type ProjectPreview =
  | 'dashboard' // rooms and occupancy
  | 'finance' // balance and spending chart
  | 'store' // skincare product shelf
  | 'procurement' // budget meter and approval list
  | 'workforce' // task dispatch board
  | 'hospital' // vitals and patient queue
  | 'inventory' // stock ledger with barcodes
  | 'marketplace' // multi-store product grid
  | 'mobile' // field app on a phone
  | 'booking' // appointment calendar
  | 'tree' // binary search tree

export interface Project {
  /** Unique, URL-friendly id. */
  id: string
  name: string
  tagline: string
  description: string
  /** Free text — the project filters are generated from the categories you use. */
  category: string
  status: ProjectStatus
  technologies: string[]
  /** Tip: "Feature name: explanation" renders the part before the colon in bold. */
  highlights: string[]
  metrics?: Fact[]
  /** Screenshot path (put files in /public/projects) or full URL. */
  image?: string
  /** Illustration shown when there is no screenshot. */
  preview?: ProjectPreview
  links?: { github?: string; live?: string }
}

export interface ExperienceItem {
  id: string
  kind: 'work' | 'education'
  /** Job title or degree. */
  title: string
  /** Company or school. */
  organization: string
  startDate: string
  endDate: string
  current?: boolean
  location?: string
  description: string
  responsibilities?: string[]
  achievements?: string[]
  technologies?: string[]
}

export interface SocialLink {
  label: string
  url: string
  icon: IconName
  /** Display text, e.g. "@thornesem". */
  handle: string
}

export interface CvConfig {
  /** File name of the PDF that `npm run cv` writes into /public. */
  fileName: string
  /** Short professional summary at the top of the CV. */
  summary: string
  /** Show the profile photo in the CV header. */
  includePhoto: boolean
  /** Ids of the projects listed on the CV, in this order. */
  projectIds: string[]
  languages: Fact[]
  /** Link to the live portfolio, shown in the CV header (hidden while empty). */
  portfolioUrl: string
}

export interface ContactConfig {
  /** Intro text above the contact details. */
  message: string
  responseTime: string
  workModel: string
  /**
   * Optional form backend that accepts JSON POST requests (e.g. "https://formspree.io/f/your-id").
   * Leave empty and the form opens the visitor's email app with the message pre-filled.
   */
  formEndpoint: string
}
