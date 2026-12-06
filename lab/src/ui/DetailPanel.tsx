import { useEffect, useRef, useState } from 'react';
import { ABOUT, SKILLS } from '../content/about';
import { BENCHES } from '../content/benches';
import { CONTACT } from '../content/contact';
import { EDUCATION } from '../content/education';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS, WRITING_META } from '../content/reflections';
import { ROLES } from '../content/roles';
import { ACCENTS, OBJECT_MAP } from '../content/site';
import { PanelLink, StatItem } from '../content/types';
import { useLabStore } from '../store/useLabStore';

function StatStrip({ stats }: { stats: StatItem[] }) {
  return (
    <div className="stat-strip">
      {stats.map((st) => (
        <div key={st.label} className="stat-cell">
          <div className="stat-val">{st.value}</div>
          <div className="stat-lbl">{st.label}</div>
        </div>
      ))}
    </div>
  );
}

function PanelLinksRow({ links }: { links: PanelLink[] }) {
  const selectObject = useLabStore((s) => s.selectObject);
  return (
    <div className="panel-actions">
      {links.map((lk) =>
        lk.flyTo ? (
          <button
            key={lk.label}
            type="button"
            className="panel-pill-btn"
            onClick={() => selectObject(lk.flyTo!)}
          >
            {lk.label} →
          </button>
        ) : (
          <a
            key={lk.label}
            className="panel-pill-btn"
            href={lk.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {lk.label} ↗
          </a>
        )
      )}
    </div>
  );
}

export function DetailPanel() {
  const panelOpen = useLabStore((s) => s.panelOpen);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const selectRole = useLabStore((s) => s.selectRole);
  const selectProject = useLabStore((s) => s.selectProject);
  const selectObject = useLabStore((s) => s.selectObject);
  const closePanel = useLabStore((s) => s.closePanel);
  const nextObject = useLabStore((s) => s.nextObject);
  const prevObject = useLabStore((s) => s.prevObject);
  const seated = useLabStore((s) => s.seated);
  const standUp = useLabStore((s) => s.standUp);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const toggleLighting = useLabStore((s) => s.toggleLighting);
  const cameraPreset = useLabStore((s) => s.cameraPreset);

  const [copied, setCopied] = useState(false);
  const [resumeTextMode, setResumeTextMode] = useState(false);
  const [pdfZoom, setPdfZoom] = useState<'fit' | number>('fit');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (seated) standUp();
        else if (panelOpen) closePanel();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [seated, panelOpen, standUp, closePanel]);

  // Scroll to highlighted reading reflection when clicked from spine
  useEffect(() => {
    if (activeObject === 'reading-shelf' && activeReflectionSlug && scrollRef.current) {
      const el = scrollRef.current.querySelector(`[data-slug="${activeReflectionSlug}"]`);
      if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, [activeObject, activeReflectionSlug]);

  if (seated) {
    return (
      <button type="button" className="seated-pill" onClick={standUp}>
        Press Escape to stand back up
      </button>
    );
  }

  const showLightingPill =
    (cameraPreset === 'math' || activeObject === 'wall-frames') && !panelOpen;

  if (!panelOpen || !activeObject) {
    return showLightingPill ? (
      <button
        type="button"
        className="lighting-pill"
        aria-pressed={lightingPreset === 'day'}
        onClick={toggleLighting}
      >
        {lightingPreset === 'night' ? 'Night shift' : 'Day shift'}
      </button>
    ) : null;
  }

  const cfg = OBJECT_MAP[activeObject];
  const accent = ACCENTS[cfg.section];

  let eyebrow = '';
  let heading = '';
  let body: React.ReactNode = null;

  switch (activeObject) {
    case 'cs-terminal': {
      eyebrow = ABOUT.eyebrow;
      heading = ABOUT.heading;
      body = (
        <>
          <p>{ABOUT.bio}</p>
          <p className="panel-p">{ABOUT.nowLine}</p>
          <StatStrip stats={ABOUT.stats} />
          <PanelLinksRow links={ABOUT.links} />
        </>
      );
      break;
    }

    case 'cs-rack': {
      eyebrow = SKILLS.eyebrow;
      heading = SKILLS.heading;
      body = (
        <div className="skills-groups">
          {SKILLS.groups.map((grp) => (
            <div key={grp.name} className="skill-group">
              <div className="skill-group-title">{grp.name}</div>
              <div className="skill-group-items">{grp.items.join(' · ')}</div>
            </div>
          ))}
        </div>
      );
      break;
    }

    case 'stats-table': {
      const b = BENCHES.stats;
      eyebrow = b.eyebrow;
      heading = b.heading;
      body = (
        <>
          {b.paragraphs.map((p, i) => (
            <p key={i} className={i > 0 ? 'panel-p' : undefined}>{p}</p>
          ))}
          {b.stats && <StatStrip stats={b.stats} />}
          {b.coursework && (
            <div className="coursework-block">
              <div className="sub-label">Statistics coursework</div>
              <div className="chip-list">
                {b.coursework.map((c) => (
                  <span key={c} className="mono-chip">{c}</span>
                ))}
              </div>
            </div>
          )}
          <div className="panel-actions">
            <button
              type="button"
              className="panel-pill-btn"
              onClick={() => selectRole('wiscurds')}
            >
              WISCURDS in Experience →
            </button>
          </div>
        </>
      );
      break;
    }

    case 'math-chalkboard': {
      const b = BENCHES.math;
      eyebrow = b.eyebrow;
      heading = b.heading;
      body = (
        <>
          {b.paragraphs.map((p, i) => (
            <p key={i} className={i > 0 ? 'panel-p' : undefined}>{p}</p>
          ))}
          {b.coursework && (
            <div className="coursework-block">
              <div className="sub-label">Mathematics coursework</div>
              <div className="chip-list">
                {b.coursework.map((c) => (
                  <span key={c} className="mono-chip">{c}</span>
                ))}
              </div>
            </div>
          )}
          <div className="panel-actions">
            <button
              type="button"
              className="panel-pill-btn"
              onClick={() => selectRole('wiscurds')}
            >
              WISCURDS EFA in Experience →
            </button>
            <button
              type="button"
              className="panel-pill-btn"
              onClick={() => selectProject('mindmesh')}
            >
              MindMesh →
            </button>
            <button
              type="button"
              className="panel-pill-btn"
              onClick={() => selectProject('defensive-predictor')}
            >
              Defensive Predictor →
            </button>
          </div>
        </>
      );
      break;
    }

    case 'experience-shelf': {
      const role = ROLES.find((r) => r.id === activeRoleId) || ROLES[0];
      eyebrow = `EXPERIENCE // ${role.org.toUpperCase()}`;
      heading = role.title;
      body = (
        <>
          <div className="switcher-row" role="tablist" aria-label="Select role">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={r.id === role.id}
                className={`switcher-chip ${r.id === role.id ? 'active' : ''}`}
                onClick={() => selectRole(r.id)}
              >
                {r.orgShort}
              </button>
            ))}
          </div>
          <div className="role-meta-line">
            <span>{role.org} · {role.location}</span>
            <span className="date-badge">{role.dates}</span>
          </div>
          {role.paragraphs.map((p, i) => (
            <p key={i} className="panel-p">{p}</p>
          ))}
          <StatStrip stats={role.stats} />
          <PanelLinksRow links={role.links} />
        </>
      );
      break;
    }

    case 'projects-table': {
      const proj = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];
      eyebrow = proj.eyebrow;
      heading = proj.name;
      body = (
        <>
          <div className="switcher-row" role="tablist" aria-label="Select project">
            {PROJECTS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === proj.id}
                className={`switcher-chip ${p.id === proj.id ? 'active' : ''}`}
                onClick={() => selectProject(p.id)}
              >
                {p.name.split(':')[0]}
              </button>
            ))}
          </div>
          {proj.inDevelopment && (
            <div className="dev-badge">In development</div>
          )}
          <p className="panel-lede">{proj.lede}</p>
          <StatStrip stats={proj.stats} />
          <p className="panel-p">{proj.paragraph}</p>
          <div className="panel-actions">
            <a className="panel-pill-btn" href={proj.caseStudyUrl} target="_blank" rel="noopener noreferrer">
              Case study ↗
            </a>
            {proj.githubUrl && (
              <a className="panel-pill-btn" href={proj.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            )}
            {proj.demoUrl && (
              <a className="panel-pill-btn" href={proj.demoUrl} target="_blank" rel="noopener noreferrer">
                Live visualizer ↗
              </a>
            )}
          </div>
        </>
      );
      break;
    }

    case 'reading-shelf': {
      eyebrow = WRITING_META.eyebrow;
      heading = `${WRITING_META.heading} (${REFLECTIONS.length})`;
      body = (
        <>
          <p className="panel-lede">{WRITING_META.tagline}</p>
          <div className="reading-list">
            {REFLECTIONS.map((ref, idx) => {
              const isHighlighted = activeReflectionSlug === ref.slug;
              return (
                <a
                  key={ref.slug}
                  data-slug={ref.slug}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`reading-card ${isHighlighted ? 'highlighted' : ''}`}
                >
                  <div className="reading-card-top">
                    <span className="reading-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="reading-title">{ref.title}</span>
                    <span className="reading-date">{ref.date}</span>
                  </div>
                  <div className="reading-author">{ref.author}</div>
                  <div className="reading-verdict">“{ref.verdict}”</div>
                </a>
              );
            })}
          </div>
          <div className="panel-actions">
            <a className="panel-pill-btn" href={WRITING_META.indexUrl} target="_blank" rel="noopener noreferrer">
              All reflections ↗
            </a>
          </div>
        </>
      );
      break;
    }

    case 'wall-frames': {
      eyebrow = EDUCATION.eyebrow;
      heading = EDUCATION.heading;
      body = (
        <>
          <div className="edu-block">
            <div className="edu-head">
              <strong>{EDUCATION.uwMadison.institution}</strong>
              <span className="date-badge">{EDUCATION.uwMadison.dates}</span>
            </div>
            <p className="panel-p">{EDUCATION.uwMadison.degrees}</p>
            <p className="panel-p">{EDUCATION.uwMadison.certificate}</p>
            <div className="chip-list">
              {EDUCATION.uwMadison.coursework.map((c) => (
                <span key={c} className="mono-chip">{c}</span>
              ))}
            </div>
          </div>

          <div className="edu-block">
            <div className="edu-head">
              <strong>{EDUCATION.cmu.institution}</strong>
              <span className="date-badge">{EDUCATION.cmu.dates}</span>
            </div>
            <p className="panel-p">{EDUCATION.cmu.program} · {EDUCATION.cmu.course}</p>
          </div>

          <div className="edu-block">
            <div className="edu-head">
              <strong>{EDUCATION.eagleScout.title}</strong>
              <span className="date-badge">{EDUCATION.eagleScout.dates}</span>
            </div>
            <p className="panel-p">{EDUCATION.eagleScout.summary}</p>
            <StatStrip stats={EDUCATION.eagleScout.stats} />
            <div className="panel-actions">
              <a className="panel-pill-btn" href={EDUCATION.eagleScout.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                Eagle Scout case study ↗
              </a>
            </div>
          </div>

          <div className="edu-block">
            <div className="sub-label">Licenses &amp; Certifications ({EDUCATION.certifications.length})</div>
            <ul className="cert-list">
              {EDUCATION.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </>
      );
      break;
    }

    case 'front-desk': {
      eyebrow = CONTACT.eyebrow;
      heading = CONTACT.heading;
      body = (
        <>
          <div className="email-row">
            <span className="email-primary">{CONTACT.email}</span>
            <button
              type="button"
              className="panel-pill-btn"
              onClick={() => {
                navigator.clipboard?.writeText(CONTACT.email);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="contact-links">
            {CONTACT.links.map((lk) => (
              <a
                key={lk.label}
                className="contact-link-row"
                href={lk.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{lk.label}</span>
                <span className="contact-link-val">{lk.value} ↗</span>
              </a>
            ))}
          </div>
          <div className="panel-actions">
            <button
              type="button"
              className="panel-pill-btn"
              onClick={() => selectObject('resume-clipboard')}
            >
              Open Resume →
            </button>
          </div>
        </>
      );
      break;
    }

    case 'resume-clipboard': {
      eyebrow = CONTACT.resume.eyebrow;
      heading = CONTACT.resume.heading;
      const zoomHash = pdfZoom === 'fit' ? '#view=Fit' : `#zoom=${pdfZoom}`;
      body = (
        <>
          <div className="resume-toolbar">
            <div className="resume-zoom-cluster">
              <button
                type="button"
                className="switcher-chip"
                onClick={() => setPdfZoom((z) => (z === 'fit' ? 85 : Math.max(50, z - 15)))}
                aria-label="Zoom out resume"
              >
                −
              </button>
              <button
                type="button"
                className="switcher-chip"
                onClick={() => setPdfZoom('fit')}
              >
                {pdfZoom === 'fit' ? 'Fit' : `${pdfZoom}%`}
              </button>
              <button
                type="button"
                className="switcher-chip"
                onClick={() => setPdfZoom((z) => (z === 'fit' ? 115 : Math.min(200, z + 15)))}
                aria-label="Zoom in resume"
              >
                +
              </button>
            </div>
            <button
              type="button"
              className={`switcher-chip ${resumeTextMode ? 'active' : ''}`}
              aria-pressed={resumeTextMode}
              onClick={() => setResumeTextMode((v) => !v)}
            >
              Text
            </button>
            <a
              className="panel-pill-btn"
              href={CONTACT.resume.externalPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF ↗
            </a>
          </div>
          {resumeTextMode ? (
            <pre className="resume-transcript">{CONTACT.resume.transcript}</pre>
          ) : (
            <object
              title="Dhruv Kithany Resume PDF"
              className="resume-frame"
              data={`${CONTACT.resume.localPdfPath}${zoomHash}`}
              type="application/pdf"
            >
              <div className="resume-fallback">
                <p>Inline PDF preview unavailable in this browser.</p>
                <pre className="resume-transcript">{CONTACT.resume.transcript}</pre>
              </div>
            </object>
          )}
        </>
      );
      break;
    }

    case 'connectome-easter-egg': {
      eyebrow = CONTACT.connectome.eyebrow;
      heading = CONTACT.connectome.heading;
      body = (
        <>
          <p>{CONTACT.connectome.body}</p>
          <div className="panel-actions">
            <a className="panel-pill-btn" href={CONTACT.connectome.href} target="_blank" rel="noopener noreferrer">
              {CONTACT.connectome.linkLabel} ↗
            </a>
          </div>
        </>
      );
      break;
    }

    default:
      break;
  }

  return (
    <aside
      className="detail-panel"
      role="dialog"
      aria-label={heading}
      style={{ '--panel-accent': accent } as React.CSSProperties}
    >
      <div className="panel-top">
        <div>
          <div className="panel-eyebrow">{eyebrow}</div>
          <h2 className="panel-heading">{heading}</h2>
        </div>
        <button
          type="button"
          className="panel-close-btn"
          onClick={closePanel}
          aria-label="Close panel"
        >
          ×
        </button>
      </div>

      <div className="panel-scroll" ref={scrollRef}>
        {body}
      </div>

      <div className="panel-footer">
        <button type="button" className="tour-btn" onClick={prevObject}>
          ← Prev object
        </button>
        <button type="button" className="tour-btn" onClick={nextObject}>
          Next object →
        </button>
      </div>
    </aside>
  );
}
