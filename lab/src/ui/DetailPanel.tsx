import { useEffect, useRef, useState } from 'react';
import { ABOUT, SKILLS } from '../content/about';
import { BENCHES } from '../content/benches';
import { CONTACT } from '../content/contact';
import { EDUCATION } from '../content/education';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS, WRITING_META } from '../content/reflections';
import { ROLES } from '../content/roles';
import { PanelLink, StatItem } from '../content/types';
import { useLabStore } from '../store/useLabStore';

function StatStrip({ stats }: { stats: StatItem[] }) {
  const applyHash = useLabStore((s) => s.applyHash);
  const selectObject = useLabStore((s) => s.selectObject);
  return (
    <div className="stat-strip">
      {stats.map((st) =>
        st.href || st.flyTo ? (
          <button
            key={st.label}
            type="button"
            className="stat-cell stat-cell-btn"
            onClick={() => {
              if (st.href?.startsWith('#/') && applyHash(st.href)) return;
              if (st.flyTo) selectObject(st.flyTo);
            }}
          >
            <div className="stat-val">{st.value}</div>
            <div className="stat-lbl stat-lbl-link">{st.label}</div>
          </button>
        ) : (
          <div key={st.label} className="stat-cell">
            <div className="stat-val">{st.value}</div>
            <div className="stat-lbl">{st.label}</div>
          </div>
        )
      )}
    </div>
  );
}

function PanelLinksRow({ links }: { links: PanelLink[] }) {
  const applyHash = useLabStore((s) => s.applyHash);
  const selectObject = useLabStore((s) => s.selectObject);
  return (
    <div className="panel-actions">
      {links.map((lk) =>
        lk.flyTo ? (
          <button
            key={lk.label}
            type="button"
            className="panel-btn"
            onClick={() => {
              if (lk.href.startsWith('#/') && applyHash(lk.href)) return;
              selectObject(lk.flyTo!);
            }}
          >
            {lk.label}
          </button>
        ) : (
          <a
            key={lk.label}
            className="panel-link-btn"
            href={lk.href}
            target={lk.external ? '_blank' : undefined}
            rel={lk.external ? 'noopener noreferrer' : undefined}
          >
            {lk.label} ↗
          </a>
        )
      )}
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

// N3 + P6: Non-blanking PDF canvas renderer with cached doc + Fit + 60%..240% zoom & pan
function ResumePdfViewer({
  url,
  zoomMode,
}: {
  url: string;
  zoomMode: 'fit' | number;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pdfDocRef = useRef<{ url: string; doc: any } | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [wrapWidth, setWrapWidth] = useState(560);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => setWrapWidth(Math.max(260, el.clientWidth - 10));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;
    setStatus('loading');

    (async () => {
      try {
        let doc = pdfDocRef.current?.url === url ? pdfDocRef.current.doc : null;
        if (!doc) {
          const pdfjsLib = await import('pdfjs-dist');
          if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
            pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
              'pdfjs-dist/build/pdf.worker.min.mjs',
              import.meta.url
            ).toString();
          }
          const loadingTask = pdfjsLib.getDocument({ url });
          doc = await loadingTask.promise;
          if (cancelled) {
            void doc.cleanup();
            return;
          }
          pdfDocRef.current = { url, doc };
        }
        const page = await doc.getPage(1);
        if (cancelled) return;

        const baseVp = page.getViewport({ scale: 1 });
        const fitScale = wrapWidth / baseVp.width;
        const scale = zoomMode === 'fit' ? fitScale : fitScale * (zoomMode / 100);
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const viewport = page.getViewport({ scale: scale * dpr });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const task = page.render({ canvasContext: ctx, canvas, viewport });
        renderTask = task;
        await task.promise;
        if (!cancelled) setStatus('ready');
      } catch (err: unknown) {
        if (!cancelled && (err as { name?: string })?.name !== 'RenderingCancelledException') {
          setStatus('error');
        }
      }
    })();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [url, zoomMode, wrapWidth]);

  if (status === 'error') {
    return (
      <div className="resume-fallback" data-pdf-status="error">
        <p className="panel-p">PDF canvas renderer unavailable; displaying text transcript.</p>
        <pre className="resume-transcript">{CONTACT.resume.transcript}</pre>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      data-pdf-status={status}
      className={`resume-canvas-wrap ${zoomMode !== 'fit' && zoomMode > 100 ? 'zoomed' : ''}`}
    >
      {status === 'loading' && <div className="resume-loading">Rendering PDF…</div>}
      <canvas ref={canvasRef} className="resume-canvas" aria-label="Dhruv Kithany Resume Page 1" />
    </div>
  );
}

export function DetailPanel() {
  const panelOpen = useLabStore((s) => s.panelOpen);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const activeSkillGroupId = useLabStore((s) => s.activeSkillGroupId);
  const activePanelAnchor = useLabStore((s) => s.activePanelAnchor);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const selectRole = useLabStore((s) => s.selectRole);
  const selectProject = useLabStore((s) => s.selectProject);
  const selectReflection = useLabStore((s) => s.selectReflection);
  const selectObject = useLabStore((s) => s.selectObject);
  const closePanel = useLabStore((s) => s.closePanel);
  const nextObject = useLabStore((s) => s.nextObject);
  const prevObject = useLabStore((s) => s.prevObject);
  const seated = useLabStore((s) => s.seated);
  const standUp = useLabStore((s) => s.standUp);
  const tourActive = useLabStore((s) => s.tourActive);
  const endTour = useLabStore((s) => s.endTour);

  const [copied, setCopied] = useState(false);
  const [resumeTextMode, setResumeTextMode] = useState(false);
  const [pdfZoom, setPdfZoom] = useState<'fit' | number>('fit');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (seated) standUp();
        else if (panelOpen) closePanel();
        return;
      }
      // B9: Left/Right arrows drive Prev/Next tour when panel is open
      if (panelOpen && !seated && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const activeEl = document.activeElement;
        if (
          activeEl &&
          (activeEl.tagName === 'INPUT' ||
            activeEl.tagName === 'TEXTAREA' ||
            activeEl.classList.contains('hotspot-pill'))
        ) {
          return;
        }
        e.preventDefault();
        if (e.key === 'ArrowRight') nextObject();
        else prevObject();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [seated, panelOpen, standUp, closePanel, nextObject, prevObject]);

  useEffect(() => {
    if (!scrollRef.current) return;
    if (activeObject === 'reading-shelf' && activeReflectionSlug) {
      const el = scrollRef.current.querySelector(`[data-slug="${activeReflectionSlug}"]`);
      if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else if (activeObject === 'cs-rack' && activeSkillGroupId) {
      const el = scrollRef.current.querySelector(`[data-skill-group="${activeSkillGroupId}"]`);
      if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else if (activeObject === 'wall-frames' && activePanelAnchor) {
      const el = scrollRef.current.querySelector(`[data-anchor="${activePanelAnchor}"]`);
      if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    } else {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeObject, activeReflectionSlug, activeSkillGroupId, activePanelAnchor]);

  if (seated) {
    return (
      <button type="button" className="seated-pill" onClick={standUp}>
        SEATED AT TERMINAL · PRESS ESCAPE TO STAND
      </button>
    );
  }

  if (!panelOpen || !activeObject) return null;

  const isWide = activeObject === 'resume-clipboard';

  let eyebrow = '';
  let heading = '';
  let body: React.ReactNode = null;

  switch (activeObject) {
    case 'about-overview': {
      eyebrow = ABOUT.eyebrow;
      heading = ABOUT.heading;
      body = (
        <>
          <p className="panel-p">{ABOUT.bio}</p>
          <p className="panel-p">{ABOUT.nowLine}</p>
          <StatStrip stats={ABOUT.stats} />
          <PanelLinksRow links={ABOUT.links} />
        </>
      );
      break;
    }

    case 'cs-terminal': {
      const b = BENCHES.cs;
      eyebrow = b.eyebrow;
      heading = b.heading;
      body = (
        <>
          {b.paragraphs.map((p, i) => (
            <p key={i} className="panel-p">
              {p}
            </p>
          ))}
          {b.stats && <StatStrip stats={b.stats} />}
          {b.coursework && (
            <div className="coursework-block">
              <div className="sub-label">Computer Science coursework</div>
              <p className="mono-comma-list">{b.coursework.join(', ')}</p>
            </div>
          )}
          <div className="panel-actions">
            <button
              type="button"
              className="panel-btn"
              onClick={() => selectObject('cs-stool')}
            >
              Take the stool
            </button>
            {b.links.map((lk) =>
              lk.flyTo ? (
                <button
                  key={lk.label}
                  type="button"
                  className="panel-btn"
                  onClick={() => selectObject(lk.flyTo!)}
                >
                  {lk.label}
                </button>
              ) : (
                <a
                  key={lk.label}
                  className="panel-link-btn"
                  href={lk.href}
                  target={lk.external ? '_blank' : undefined}
                  rel={lk.external ? 'noopener noreferrer' : undefined}
                >
                  {lk.label} ↗
                </a>
              )
            )}
          </div>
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
            <div
              key={grp.id}
              data-skill-group={grp.id}
              className={`skill-group ${activeSkillGroupId === grp.id ? 'highlighted' : ''}`}
            >
              <div className="skill-group-title">{grp.rackLabel}</div>
              <p className="mono-comma-list">{grp.items.join(', ')}</p>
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
            <p key={i} className="panel-p">
              {p}
            </p>
          ))}
          {b.stats && <StatStrip stats={b.stats} />}
          {b.coursework && (
            <div className="coursework-block">
              <div className="sub-label">Statistics coursework</div>
              <p className="mono-comma-list">{b.coursework.join(', ')}</p>
            </div>
          )}
          <div className="panel-actions">
            <button
              type="button"
              className="panel-btn"
              onClick={() => selectRole('wiscurds')}
            >
              WISCURDS in Experience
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
            <p key={i} className="panel-p">
              {p}
            </p>
          ))}
          {b.coursework && (
            <div className="coursework-block">
              <div className="sub-label">Mathematics coursework</div>
              <p className="mono-comma-list">{b.coursework.join(', ')}</p>
            </div>
          )}
          <div className="panel-actions">
            <button
              type="button"
              className="panel-btn"
              onClick={() => selectRole('wiscurds')}
            >
              WISCURDS EFA in Experience
            </button>
            <button
              type="button"
              className="panel-btn"
              onClick={() => selectProject('mindmesh')}
            >
              MindMesh
            </button>
            <button
              type="button"
              className="panel-btn"
              onClick={() => selectProject('defensive-predictor')}
            >
              Defensive Predictor
            </button>
          </div>
        </>
      );
      break;
    }

    case 'experience-shelf': {
      const role = ROLES.find((r) => r.id === activeRoleId) || ROLES[0];
      eyebrow = `// EXPERIENCE · ${role.org.toUpperCase()}`;
      heading = role.title;
      body = (
        <>
          <div className="index-grid-2col" role="tablist" aria-label="Select role">
            {ROLES.map((r, i) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={r.id === role.id}
                className={`index-tab-btn ${r.id === role.id ? 'active' : ''}`}
                onClick={() => selectRole(r.id)}
              >
                <span className="index-tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="index-tab-lbl">{r.orgShort}</span>
              </button>
            ))}
          </div>
          <div className="role-meta-line">
            <span>
              {role.org.toUpperCase()} · {role.location.toUpperCase()}
            </span>
            <span className="date-plain">{role.dates.toUpperCase()}</span>
          </div>
          {role.paragraphs.map((p, i) => (
            <p key={i} className="panel-p">
              {p}
            </p>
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
          <div className="index-grid-2col" role="tablist" aria-label="Select project">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === proj.id}
                className={`index-tab-btn ${p.id === proj.id ? 'active' : ''}`}
                onClick={() => selectProject(p.id)}
              >
                <span className="index-tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="index-tab-lbl">
                  {p.id === 'defensive-predictor' ? 'PRE-SNAP ML' : p.name.split(':')[0].toUpperCase()}
                </span>
              </button>
            ))}
          </div>
          {proj.inDevelopment && <div className="dev-badge">IN DEVELOPMENT</div>}
          <p className="panel-p">{proj.paragraph}</p>
          <StatStrip stats={proj.stats} />
          <div className="panel-actions">
            <a
              className="panel-link-btn"
              href={proj.caseStudyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              CASE STUDY ↗
            </a>
            {proj.githubUrl && (
              <a
                className="panel-link-btn"
                href={proj.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GITHUB ↗
              </a>
            )}
            {proj.demoUrl && (
              <a
                className="panel-link-btn"
                href={proj.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LIVE VISUALIZER ↗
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
          <p className="panel-p">{WRITING_META.tagline}</p>
          <div className="reading-list">
            {REFLECTIONS.map((ref, idx) => {
              const isHighlighted = activeReflectionSlug === ref.slug;
              return (
                <div
                  key={ref.slug}
                  data-slug={ref.slug}
                  className={`reading-card ${isHighlighted ? 'highlighted' : ''}`}
                >
                  <button
                    type="button"
                    className="reading-card-trigger"
                    onClick={() => selectReflection(ref.slug)}
                  >
                    <div className="reading-card-top">
                      <span className="reading-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="reading-title">{ref.title}</span>
                      <span className="reading-date">{ref.date.toUpperCase()}</span>
                    </div>
                    <div className="reading-author">{ref.author.toUpperCase()}</div>
                    <div className="reading-verdict">“{ref.verdict}”</div>
                  </button>
                  {isHighlighted && (
                    <div className="reading-inline-actions">
                      <a
                        className="panel-link-btn"
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        READ FULL ESSAY ↗
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="panel-actions">
            <a
              className="panel-link-btn"
              href={WRITING_META.indexUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              EXTERNAL WRITING INDEX ↗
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
          <div className="edu-block" data-anchor="certs" id="certs">
            <div className="sub-label">
              LICENSES &amp; CERTIFICATIONS ({EDUCATION.certifications.length})
            </div>
            <ul className="cert-list">
              {EDUCATION.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>

          <div className="edu-block">
            <div className="edu-head">
              <span className="edu-org">{EDUCATION.uwMadison.institution}</span>
              <span className="date-plain">{EDUCATION.uwMadison.dates.toUpperCase()}</span>
            </div>
            <p className="panel-p">{EDUCATION.uwMadison.degrees}</p>
            <p className="panel-p">{EDUCATION.uwMadison.certificate}</p>
            <p className="mono-comma-list">{EDUCATION.uwMadison.coursework.join(', ')}</p>
          </div>

          <div className="edu-block">
            <div className="edu-head">
              <span className="edu-org">{EDUCATION.cmu.institution}</span>
              <span className="date-plain">{EDUCATION.cmu.dates.toUpperCase()}</span>
            </div>
            <p className="panel-p">
              {EDUCATION.cmu.program} · {EDUCATION.cmu.course}
            </p>
          </div>

          <div className="edu-block">
            <div className="edu-head">
              <span className="edu-org">{EDUCATION.eagleScout.title}</span>
              <span className="date-plain">{EDUCATION.eagleScout.dates.toUpperCase()}</span>
            </div>
            <p className="panel-p">{EDUCATION.eagleScout.summary}</p>
            <StatStrip stats={EDUCATION.eagleScout.stats} />
            <div className="panel-actions">
              <a
                className="panel-link-btn"
                href={EDUCATION.eagleScout.caseStudyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                EAGLE SCOUT CASE STUDY ↗
              </a>
            </div>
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
          <p className="panel-p">{CONTACT.body}</p>
          <div className="email-row">
            <span className="email-primary">{CONTACT.email}</span>
            <button
              type="button"
              className="panel-btn"
              onClick={() => {
                navigator.clipboard?.writeText(CONTACT.email).catch(() => {});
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
              className="panel-btn primary-cta"
              onClick={() => selectObject('resume-clipboard')}
            >
              Open Resume
            </button>
          </div>
          <StatStrip stats={CONTACT.stats} />
        </>
      );
      break;
    }

    case 'resume-clipboard': {
      eyebrow = CONTACT.resume.eyebrow;
      heading = CONTACT.resume.heading;
      body = (
        <>
          <div className="resume-toolbar">
            <div className="resume-zoom-cluster">
              <button
                type="button"
                className="switcher-chip"
                onClick={() => setPdfZoom((z) => (z === 'fit' ? 85 : Math.max(60, z - 20)))}
                aria-label="Zoom out resume"
              >
                −
              </button>
              <button
                type="button"
                className={`switcher-chip ${!resumeTextMode && pdfZoom === 'fit' ? 'active' : ''}`}
                aria-pressed={!resumeTextMode && pdfZoom === 'fit'}
                onClick={() => {
                  setResumeTextMode(false);
                  setPdfZoom('fit');
                }}
              >
                {pdfZoom === 'fit' ? 'FIT' : `${pdfZoom}%`}
              </button>
              <button
                type="button"
                className="switcher-chip"
                onClick={() => {
                  setResumeTextMode(false);
                  setPdfZoom((z) => (z === 'fit' ? 130 : Math.min(240, z + 20)));
                }}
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
              TEXT
            </button>
            <a
              className="panel-link-btn"
              href={CONTACT.resume.localPdfPath}
              target="_blank"
              rel="noopener noreferrer"
            >
              OPEN PDF ↗
            </a>
          </div>
          {!resumeTextMode && pdfZoom !== 'fit' && pdfZoom > 100 && (
            <div className="resume-scroll-hint">SCROLL BAR OR SHIFT + WHEEL TO PAN</div>
          )}
          {resumeTextMode ? (
            <pre className="resume-transcript">{CONTACT.resume.transcript}</pre>
          ) : (
            <ResumePdfViewer url={CONTACT.resume.localPdfPath} zoomMode={pdfZoom} />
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
          <p className="panel-p">{CONTACT.connectome.body}</p>
          <div className="panel-actions">
            <a className="panel-link-btn" href={CONTACT.connectome.href}>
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
      className={`detail-panel ${isWide ? 'wide' : ''}`}
      role="dialog"
      aria-label={heading}
    >
      <div className="panel-top">
        <div className="panel-top-text">
          <div className="panel-eyebrow">{eyebrow}</div>
          <h2 className="panel-heading">{heading}</h2>
        </div>
        <button
          type="button"
          className="panel-close-btn"
          onClick={closePanel}
          aria-label="Close panel"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="panel-scroll" ref={scrollRef}>
        {body}
      </div>

      <div className="panel-footer">
        <button type="button" className="tour-link-btn" onClick={prevObject}>
          ← PREV
        </button>
        {tourActive && (
          <button type="button" className="tour-link-btn tour-end-btn" onClick={endTour}>
            END TOUR
          </button>
        )}
        <button type="button" className="tour-link-btn" onClick={nextObject}>
          NEXT →
        </button>
      </div>
    </aside>
  );
}
