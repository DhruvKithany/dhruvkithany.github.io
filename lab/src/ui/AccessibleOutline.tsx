import { ABOUT, SKILLS } from '../content/about';
import { BENCHES } from '../content/benches';
import { CONTACT } from '../content/contact';
import { EDUCATION } from '../content/education';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS, WRITING_META } from '../content/reflections';
import { RESEARCH_LABS } from '../content/research';
import { ROLES } from '../content/roles';
import { SITE } from '../content/site';

export function AccessibleOutline() {
  return (
    <section className="sr-only" aria-label="Portfolio text outline">
      <h1>{SITE.title}</h1>

      <h2>About</h2>
      <p>{ABOUT.bio}</p>
      <p>{ABOUT.nowLine}</p>

      <h2>Computer Science</h2>
      <p>{BENCHES.cs.paragraphs.join(' ')}</p>

      <h2>Statistics</h2>
      <p>{BENCHES.stats.paragraphs.join(' ')}</p>

      <h2>Mathematics</h2>
      <p>{BENCHES.math.paragraphs.join(' ')}</p>

      <h2>Experience ({ROLES.length})</h2>
      <ul>
        {ROLES.map((r) => (
          <li key={r.id}>
            <h3>{r.title} — {r.org} ({r.dates})</h3>
            <p>{r.paragraphs.join(' ')}</p>
          </li>
        ))}
      </ul>

      <h2>Research ({RESEARCH_LABS.length} — 2 labs + 3 engineering programs)</h2>
      <ul>
        {RESEARCH_LABS.map((lab) => (
          <li key={lab.id}>
            <h3>{lab.name} — {lab.focus}</h3>
            <p>{lab.question} {lab.results}</p>
          </li>
        ))}
      </ul>

      <h2>Projects ({PROJECTS.length})</h2>
      <ul>
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.paragraph}</p>
            <a href={p.caseStudyUrl}>{p.name} case study</a>
            {p.githubUrl && <a href={p.githubUrl}>{p.name} GitHub</a>}
          </li>
        ))}
      </ul>

      <h2>{WRITING_META.heading} ({REFLECTIONS.length})</h2>
      <p>{WRITING_META.tagline}</p>
      <ul>
        {REFLECTIONS.map((ref) => (
          <li key={ref.slug}>
            <a href={ref.url}>{ref.title} by {ref.author} ({ref.date})</a> — {ref.verdict}
          </li>
        ))}
      </ul>

      <h2>Contact</h2>
      <p>{CONTACT.body}</p>
      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      <a href={CONTACT.resume.localPdfPath}>Resume PDF</a>
      <a href={SITE.classicViewUrl}>Classic 2D portfolio</a>

      <h2>Skills ({SKILLS.groups.reduce((n, g) => n + g.items.length, 0)})</h2>
      {SKILLS.groups.map((g) => (
        <p key={g.name}>{g.name}: {g.items.join(', ')}</p>
      ))}

      <h2>Education</h2>
      <p>{EDUCATION.uwMadison.institution}: {EDUCATION.uwMadison.degrees}; {EDUCATION.uwMadison.certificate} ({EDUCATION.uwMadison.dates}).</p>
      <p>{EDUCATION.cmu.institution}: {EDUCATION.cmu.program} — {EDUCATION.cmu.course}.</p>
      <p>{EDUCATION.eagleScout.title}: {EDUCATION.eagleScout.summary}</p>
      <ul>
        {EDUCATION.certifications.map((c) => (
          <li key={c.title}>
            {c.title} ({c.issuer}, {c.date})
          </li>
        ))}
      </ul>
    </section>
  );
}
