/**
 * Builds the downloadable CV (PDF) from src/data/portfolio.ts.
 *
 *   npm run cv   →  public/<cv.fileName>
 *
 * It also runs automatically before `npm run build`, so the deployed CV always
 * matches the website. Edit the data file, not this script, to change the content.
 */
import {
  Defs,
  Document,
  Font,
  Image,
  LinearGradient,
  Link,
  Page,
  RadialGradient,
  Rect,
  Stop,
  StyleSheet,
  Svg,
  Text,
  View,
  renderToFile,
} from '@react-pdf/renderer'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Fragment, type ReactNode } from 'react'
import { cv, experience, profile, projects, skillCategories, socials } from '../src/data/portfolio'
import type { ExperienceItem, Project } from '../src/types/portfolio'
import { splitHighlight } from '../src/utils/format'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUTPUT_PATH = path.join(ROOT, 'public', cv.fileName)

/* ── Font: Space Grotesk, same as the website, loaded from the local @fontsource package ── */

const fontFile = (weight: number) =>
  path.join(ROOT, 'node_modules', '@fontsource', 'space-grotesk', 'files', `space-grotesk-latin-${weight}-normal.woff`)

Font.register({
  family: 'Space Grotesk',
  fonts: [400, 500, 600, 700].map((weight) => ({ src: fontFile(weight), fontWeight: weight })),
})
// Keep words whole instead of hyphenating them at line ends.
Font.registerHyphenationCallback((word) => [word])

/* ── Styles: light, print-friendly version of the website palette ── */

const color = {
  text: '#0f172a',
  muted: '#475569',
  faint: '#64748b',
  accent: '#1d62e0',
  cyan: '#0b7f9c',
  rule: '#dbe3ef',
  soft: '#f3f6fb',
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 52,
    paddingHorizontal: 44,
    fontFamily: 'Space Grotesk',
    fontSize: 8.7,
    lineHeight: 1.4,
    color: color.text,
  },
  topBar: { position: 'absolute', top: 0, left: 0, right: 0, height: 4, flexDirection: 'row' },
  topBarAccent: { flex: 3, backgroundColor: color.accent },
  topBarCyan: { flex: 1, backgroundColor: color.cyan },

  header: { flexDirection: 'row', alignItems: 'center' },
  photoFrame: { position: 'relative', width: 72, height: 90, marginRight: 18, borderRadius: 8, overflow: 'hidden' },
  photoBackdrop: { position: 'absolute', top: 0, left: 0, width: 72, height: 90 },
  // Wider than the frame and anchored to the bottom, so head and shoulders fill it.
  photo: { position: 'absolute', bottom: 0, left: 0, width: 78, height: 108 },
  headerText: { flex: 1 },
  name: { fontSize: 25, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.1 },
  role: { marginTop: 3, fontSize: 11.5, fontWeight: 600, color: color.accent },
  contacts: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 9 },
  contact: { width: '50%', marginBottom: 4, paddingRight: 8 },
  contactLabel: { fontSize: 6.5, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase', color: color.faint },
  contactValue: { fontSize: 8.5, color: color.text, textDecoration: 'none' },
  headerRule: { marginTop: 12, height: 1, backgroundColor: color.rule },

  section: { marginTop: 12 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', marginBottom: 7 },
  sectionTitle: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: color.accent,
  },
  sectionRule: { flex: 1, height: 1, marginLeft: 8, backgroundColor: color.rule },
  paragraph: { color: color.muted },

  // Space above every entry but the first. A bottom margin would make react-pdf move a whole
  // entry to the next page whenever that margin crosses the page edge, even if the entry fits.
  entry: { marginTop: 10 },
  entryHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  entryTitle: { fontSize: 11, fontWeight: 600 },
  entryPeriod: { fontSize: 8.5, fontWeight: 500, color: color.cyan },
  entryOrg: { marginTop: 1, fontWeight: 500 },
  entryOrgLocation: { fontWeight: 400, color: color.faint },
  entryText: { marginTop: 4, marginBottom: 3, color: color.muted },
  subLabel: {
    marginTop: 4,
    marginBottom: 2,
    fontSize: 6.5,
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: color.faint,
  },
  bullet: { flexDirection: 'row', marginBottom: 1.5 },
  bulletMark: { width: 10, color: color.cyan },
  bulletText: { flex: 1, color: color.muted },
  bulletTextStrong: { flex: 1, fontWeight: 500, color: color.text },
  bulletTitle: { fontWeight: 600, color: color.text },
  tech: { marginTop: 4, fontSize: 7.5, color: color.faint },

  projects: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  project: {
    width: '49%',
    marginBottom: 7,
    paddingVertical: 7,
    paddingHorizontal: 9,
    borderWidth: 1,
    borderColor: color.rule,
    borderRadius: 6,
    backgroundColor: color.soft,
  },
  projectName: { fontSize: 10, fontWeight: 600, lineHeight: 1.25 },
  projectMeta: { marginTop: 2, fontSize: 7, fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase', color: color.cyan },
  projectText: { marginTop: 4, fontSize: 8.5, color: color.muted },

  skillRow: { flexDirection: 'row', marginBottom: 4 },
  skillLabel: { width: 88, fontWeight: 600 },
  skillList: { flex: 1, color: color.muted },

  footerRule: { position: 'absolute', left: 44, right: 44, bottom: 36, height: 1, backgroundColor: color.rule },
  footerText: { position: 'absolute', left: 44, bottom: 22, fontSize: 7.5, color: color.faint },
})

/* ── Data helpers ── */

const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
const period = (item: ExperienceItem) => `${item.startDate} – ${item.endDate}`

const work = experience.filter((item) => item.kind === 'work')
const education = experience.filter((item) => item.kind === 'education')
const cvProjects = cv.projectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is Project => project !== undefined)

interface ContactLink {
  value: string
  href?: string
}

interface ContactItem {
  label: string
  /** Shown on one line, separated by dots (e.g. two phone numbers). */
  links: ContactLink[]
}

const phones = profile.phones.filter((phone) => phone.trim() !== '')

const contacts: ContactItem[] = [
  { label: 'Email', links: [{ value: profile.email, href: `mailto:${profile.email}` }] },
  ...(phones.length > 0
    ? [{ label: 'Phone', links: phones.map((phone) => ({ value: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` })) }]
    : []),
  { label: profile.address ? 'Address' : 'Location', links: [{ value: profile.address || profile.location }] },
  ...(cv.portfolioUrl ? [{ label: 'Portfolio', links: [{ value: shortUrl(cv.portfolioUrl), href: cv.portfolioUrl }] }] : []),
  ...socials
    .filter((social) => social.icon !== 'mail')
    .map((social) => ({
      label: social.label,
      links: [{ value: social.icon === 'telegram' ? social.handle : shortUrl(social.url), href: social.url }],
    })),
]

/* ── Building blocks ── */

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      {/* Keeps a heading from being stranded alone at the bottom of a page. */}
      <View style={styles.sectionHeading} minPresenceAhead={48}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.sectionRule} />
      </View>
      {children}
    </View>
  )
}

function Bullet({ children, strong = false }: { children: string; strong?: boolean }) {
  // "Area: details" bullets show the area name in bold, like the website.
  const { title, body } = splitHighlight(children)
  return (
    <View style={styles.bullet}>
      <Text style={styles.bulletMark}>•</Text>
      <Text style={strong ? styles.bulletTextStrong : styles.bulletText}>
        {title && <Text style={styles.bulletTitle}>{title}: </Text>}
        {body}
      </Text>
    </View>
  )
}

function ExperienceEntry({ item, first }: { item: ExperienceItem; first: boolean }) {
  return (
    // Long entries may continue on the next page, but the heading block always stays together.
    <View style={first ? undefined : styles.entry}>
      <View wrap={false}>
        <View style={styles.entryHead}>
          <Text style={styles.entryTitle}>{item.title}</Text>
          <Text style={styles.entryPeriod}>{period(item)}</Text>
        </View>
        <Text style={styles.entryOrg}>
          {item.organization}
          {item.location && <Text style={styles.entryOrgLocation}> · {item.location}</Text>}
        </Text>
        <Text style={styles.entryText}>{item.description}</Text>
      </View>
      {item.responsibilities?.map((responsibility) => <Bullet key={responsibility}>{responsibility}</Bullet>)}
      {item.achievements && item.achievements.length > 0 && (
        <>
          <Text style={styles.subLabel}>Key achievements</Text>
          {item.achievements.map((achievement) => (
            <Bullet key={achievement} strong>
              {achievement}
            </Bullet>
          ))}
        </>
      )}
      {item.technologies && item.technologies.length > 0 && (
        <Text style={styles.tech}>{item.technologies.join('  ·  ')}</Text>
      )}
    </View>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <View style={styles.project} wrap={false}>
      <Text style={styles.projectName}>{project.name}</Text>
      <Text style={styles.projectMeta}>
        {project.category} · {project.status}
      </Text>
      <Text style={styles.projectText}>{project.tagline}</Text>
      <Text style={styles.tech}>{project.technologies.slice(0, 4).join('  ·  ')}</Text>
    </View>
  )
}

/* ── Document ── */

type Photo = { data: Buffer; format: 'jpg' | 'png' }

function buildDocument(photo: Photo | null) {
  return (
    <Document
      title={`${profile.name} — CV`}
      author={profile.name}
      subject={`${profile.role} — Curriculum Vitae`}
      keywords={skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)).join(', ')}
      creator={profile.name}
      producer={profile.name}
      language="en"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.topBar} fixed>
          <View style={styles.topBarAccent} />
          <View style={styles.topBarCyan} />
        </View>

        <View style={styles.header}>
          {photo && (
            <View style={styles.photoFrame}>
              {/* Same blue studio backdrop as the website, behind the cut-out photo. */}
              <Svg style={styles.photoBackdrop} viewBox="0 0 72 90">
                <Defs>
                  <LinearGradient id="photoBackdrop" x1="0" y1="0" x2="0.35" y2="1">
                    <Stop offset="0" stopColor="#3a7bff" />
                    <Stop offset="0.48" stopColor="#1d4ed8" />
                    <Stop offset="1" stopColor="#0e7490" />
                  </LinearGradient>
                  <RadialGradient id="photoGlow" cx="0.5" cy="0.18" r="0.6">
                    <Stop offset="0" stopColor="#ffffff" stopOpacity={0.3} />
                    <Stop offset="1" stopColor="#ffffff" stopOpacity={0} />
                  </RadialGradient>
                </Defs>
                <Rect x="0" y="0" width="72" height="90" fill="url(#photoBackdrop)" />
                <Rect x="0" y="0" width="72" height="90" fill="url(#photoGlow)" />
              </Svg>
              <Image src={photo} style={styles.photo} />
            </View>
          )}
          <View style={styles.headerText}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.role}>{profile.role}</Text>
            <View style={styles.contacts}>
              {contacts.map((item) => (
                <View key={item.label} style={styles.contact}>
                  <Text style={styles.contactLabel}>{item.label}</Text>
                  <Text style={styles.contactValue}>
                    {item.links.map((link, index) => (
                      <Fragment key={link.value}>
                        {index > 0 && '  ·  '}
                        {link.href ? (
                          <Link src={link.href} style={styles.contactValue}>
                            {link.value}
                          </Link>
                        ) : (
                          link.value
                        )}
                      </Fragment>
                    ))}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
        <View style={styles.headerRule} />

        <Section title="Profile">
          <Text style={styles.paragraph}>{cv.summary}</Text>
        </Section>

        <Section title="Experience">
          {work.map((item, index) => (
            <ExperienceEntry key={item.id} item={item} first={index === 0} />
          ))}
        </Section>

        {cvProjects.length > 0 && (
          <Section title="Selected projects">
            <View style={styles.projects}>
              {cvProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </View>
          </Section>
        )}

        <Section title="Skills & languages">
          {skillCategories.map((category) => (
            <View key={category.id} style={styles.skillRow} wrap={false}>
              <Text style={styles.skillLabel}>{category.title}</Text>
              <Text style={styles.skillList}>{category.skills.map((skill) => skill.name).join(', ')}</Text>
            </View>
          ))}
          {cv.languages.length > 0 && (
            <View style={styles.skillRow} wrap={false}>
              <Text style={styles.skillLabel}>Languages</Text>
              <Text style={styles.skillList}>
                {cv.languages.map((language) => `${language.label} (${language.value})`).join(', ')}
              </Text>
            </View>
          )}
        </Section>

        {education.length > 0 && (
          // Kept in one piece so the heading never sits alone at the bottom of a page.
          <View wrap={false}>
            <Section title="Education">
              {education.map((item, index) => (
                <View key={item.id} style={index === 0 ? undefined : styles.entry}>
                  <View style={styles.entryHead}>
                    <Text style={styles.entryTitle}>{item.title}</Text>
                    <Text style={styles.entryPeriod}>{period(item)}</Text>
                  </View>
                  <Text style={styles.entryOrg}>
                    {item.organization}
                    {item.location && <Text style={styles.entryOrgLocation}> · {item.location}</Text>}
                  </Text>
                  <Text style={styles.entryText}>{item.description}</Text>
                </View>
              ))}
            </Section>
          </View>
        )}

        <View style={styles.footerRule} fixed />
        <Text style={styles.footerText} fixed>
          {profile.name} · {profile.role} · {profile.email}
        </Text>
      </Page>
    </Document>
  )
}

/* ── Run ── */

async function loadPhoto(): Promise<Photo | null> {
  if (!cv.includePhoto) return null
  const { src } = profile.photo
  try {
    let data: Buffer
    if (/^https?:\/\//.test(src)) {
      const response = await fetch(src)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      data = Buffer.from(await response.arrayBuffer())
    } else {
      data = await readFile(path.join(ROOT, 'public', src))
    }
    const isPng = data[0] === 0x89 && data[1] === 0x50
    return { data, format: isPng ? 'png' : 'jpg' }
  } catch (error) {
    console.warn(`  ! Could not load the profile photo (${(error as Error).message}); the CV is generated without it.`)
    return null
  }
}

function warnAboutContent() {
  const unknownIds = cv.projectIds.filter((id) => !projects.some((project) => project.id === id))
  if (unknownIds.length > 0) console.warn(`  ! Unknown project ids in cv.projectIds: ${unknownIds.join(', ')}`)

  const printed = JSON.stringify({ profile, experience, cvProjects, cv })
  if (/20XX|University Name/i.test(printed)) {
    console.warn('  ! The CV still contains placeholder values (e.g. "University Name" or "20XX") — update src/data/portfolio.ts.')
  }
}

warnAboutContent()
const photo = await loadPhoto()
await renderToFile(buildDocument(photo), OUTPUT_PATH)
console.log(`  ✓ CV written to ${path.relative(ROOT, OUTPUT_PATH)}`)
