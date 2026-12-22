import { useEffect, useRef, useState } from 'react';
import { ABOUT, SKILLS } from '../content/about';
import { BENCHES } from '../content/benches';
import { CONTACT } from '../content/contact';
import { COURSEWORK_LEDGER, EDUCATION } from '../content/education';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS, WRITING_META } from '../content/reflections';
import { RESEARCH_LABS } from '../content/research';
import { ROLES } from '../content/roles';
import { OBJECT_MAP, RECRUITER_TOUR_ORDER, TOUR_ORDER } from '../content/site';
import { CourseTermBlock, ObjectKey, PanelLink, StatItem } from '../content/types';
import { useLabStore } from '../store/useLabStore';
import { loadPdfDocument } from '../utils/resumePdf';

function SectionHead({ title }: { title: string }) {
  return <div className="ledger-section-head">{title}</div>;
}

function StatLedger({ stats }: { stats: StatItem[] }) {
  const applyHash = useLabStore((s) => s.applyHash);
  const selectObject = useLabStore((s) => s.selectObject);

  return (
    <div className="stat-ledger" role="table" aria-label="Measured metrics">
      {stats.map((st) => {
        const inner = (
          <>
            <div className="stat-ledger-left">
              <div className="stat-ledger-label">{st.label}</div>
              {st.context && <div className="stat-ledger-ctx">{st.context}</div>}
            </div>
            <div className="stat-ledger-val">{st.value}</div>
          </>
        );
        return st.href || st.flyTo ? (
          <button
            key={st.label}
            type="button"
            className="stat-ledger-row stat-ledger-link"
            onClick={() => {
              if (st.href?.startsWith('#/') && applyHash(st.href)) return;
              if (st.flyTo) selectObject(st.flyTo);
            }}
          >
            {inner}
          </button>
        ) : (
          <div key={st.label} className="stat-ledger-row" role="row">
            {inner}
          </div>
        );
      })}
    </div>
  );
}

interface ActionRowSpec {
  label: string;
  href?: string;
  external?: boolean;
  primary?: boolean;
  rightText?: string;
  onClick?: () => void;
}

function LedgerActions({ rows }: { rows: ActionRowSpec[] }) {
  return (
    <div className="ledger-actions">
      {rows.map((row) => {
        const cls = `ledger-action-row ${row.primary ? 'ledger-action-primary' : ''}`;
        const arrow = row.external ? '↗' : '→';
        if (row.href) {
          return (
            <a
              key={row.label}
              className={cls}
              href={row.href}
              target={row.external ? '_blank' : undefined}
              rel={row.external ? 'noopener noreferrer' : undefined}
            >
              <span className="ledger-row-label">{row.label}</span>
              <span className="ledger-row-arrow" aria-hidden="true">
                {row.rightText || arrow}
              </span>
            </a>
          );
        }
        return (
          <button key={row.label} type="button" className={cls} onClick={row.onClick}>
            <span className="ledger-row-label">{row.label}</span>
            <span className="ledger-row-arrow" aria-hidden="true">
              {row.rightText || arrow}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function PanelLinksLedger({ links }: { links: PanelLink[] }) {
  const applyHash = useLabStore((s) => s.applyHash);
  const selectObject = useLabStore((s) => s.selectObject);

  const rows: ActionRowSpec[] = links.map((lk) =>
    lk.flyTo
      ? {
          label: lk.label,
          onClick: () => {
            if (lk.href.startsWith('#/') && applyHash(lk.href)) return;
            selectObject(lk.flyTo!);
          },
        }
      : {
          label: lk.label,
          href: lk.href,
          external: lk.external,
        }
  );
  return <LedgerActions rows={rows} />;
}

function CourseworkLedger({ terms }: { terms: CourseTermBlock[] }) {
  return (
    <div className="course-ledger">
      {terms.map((blk) => (
        <div key={blk.term} className="course-ledger-row">
          <div className="course-ledger-term-col">
            <div className="course-ledger-term">{blk.term}</div>
            {blk.note && <div className="course-ledger-note">{blk.note}</div>}
          </div>
          <div className="course-ledger-items">
            {blk.courses.map((c) => (
              <div key={`${blk.term}-${c.code}`} className="course-item">
                <span className="course-code">{c.code}</span>
                <span className="course-title">
                  {c.title}
                  {typeof c.credits === 'number' ? ` (${c.credits})` : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      width="15"
      height="15"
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
  const [hasPainted, setHasPainted] = useState(false);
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
    if (!hasPainted) setStatus('loading');

    (async () => {
      try {
        let doc = pdfDocRef.current?.url === url ? pdfDocRef.current.doc : null;
        if (!doc) {
          doc = await loadPdfDocument(url);
          if (cancelled) {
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
        if (!cancelled) {
          setHasPainted(true);
          setStatus('ready');
        }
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
  }, [url, zoomMode, wrapWidth, hasPainted]);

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
      {!hasPainted && status === 'loading' && (
        <div className="resume-loading">Loading PDF…</div>
      )}
      <canvas ref={canvasRef} className="resume-canvas" aria-label="Dhruv Kithany Resume Page 1" />
    </div>
  );
}

function getAdjacentLabels(
  activeObject: ObjectKey,
  tourActive: boolean,
  tourMode: 'recruiter' | 'full'
): { prevLabel: string | null; nextLabel: string } {
  const order = tourActive && tourMode === 'recruiter' ? RECRUITER_TOUR_ORDER : TOUR_ORDER;
  const idx = order.indexOf(activeObject);
  if (idx === -1) {
    return {
      prevLabel: OBJECT_MAP[order[order.length - 1]].label,
      nextLabel: OBJECT_MAP[order[0]].label,
    };
  }
  const atTourStart = tourActive && idx === 0;
  const atTourEnd = tourActive && idx === order.length - 1;
  const prevKey = order[(idx - 1 + order.length) % order.length];
  const nextKey = order[(idx + 1) % order.length];
  return {
    prevLabel: atTourStart ? null : OBJECT_MAP[prevKey].label,
    nextLabel: atTourEnd ? 'Restart tour' : OBJECT_MAP[nextKey].label,
  };
}

export function DetailPanel() {
  const panelOpen = useLabStore((s) => s.panelOpen);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeLabId = useLabStore((s) => s.activeLabId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const activeSkillGroupId = useLabStore((s) => s.activeSkillGroupId);
  const activePanelAnchor = useLabStore((s) => s.activePanelAnchor);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const selectRole = useLabStore((s) => s.selectRole);
  const selectLab = useLabStore((s) => s.selectLab);
  const selectProject = useLabStore((s) => s.selectProject);
  const selectReflection = useLabStore((s) => s.selectReflection);
  const selectObject = useLabStore((s) => s.selectObject);
  const closePanel = useLabStore((s) => s.closePanel);
  const nextObject = useLabStore((s) => s.nextObject);
  const prevObject = useLabStore((s) => s.prevObject);
  const seated = useLabStore((s) => s.seated);
  const standUp = useLabStore((s) => s.standUp);
  const announce = useLabStore((s) => s.announce);
  const tourActive = useLabStore((s) => s.tourActive);
  const tourMode = useLabStore((s) => s.tourMode);
  const endTour = useLabStore((s) => s.endTour);
  const activeViewpoint = useLabStore((s) => s.activeViewpoint);
  const exitViewpoint = useLabStore((s) => s.exitViewpoint);

  const [copied, setCopied] = useState(false);
  const [resumeTextMode, setResumeTextMode] = useState(false);
  const [pdfZoom, setPdfZoom] = useState<'fit' | number>('fit');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (seated) standUp();
        else if (panelOpen) closePanel();
        else if (activeViewpoint) exitViewpoint();
        return;
      }
      if (panelOpen && !seated && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const activeEl = document.activeElement;
        if (
          activeEl &&
          (activeEl.tagName === 'INPUT' ||
            activeEl.tagName === 'TEXTAREA' ||
            activeEl.classList.contains('hotspot-specimen'))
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
  }, [seated, panelOpen, activeViewpoint, standUp, closePanel, exitViewpoint, nextObject, prevObject]);

  // Reset scroll offset on every panel switch OR role / lab / project tab change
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
  }, [
    activeObject,
    activeRoleId,
    activeLabId,
    activeProjectId,
    activeReflectionSlug,
    activeSkillGroupId,
    activePanelAnchor,
  ]);

  if (seated) {
    return (
      <button type="button" className="seated-pill" onClick={standUp}>
        Seated at terminal — Press Escape to stand
      </button>
    );
  }

  if (!panelOpen || !activeObject) return null;

  const isWide = activeObject === 'resume-clipboard';
  const { prevLabel, nextLabel } = getAdjacentLabels(activeObject, tourActive, tourMode);

  let eyebrow = '';
  let heading = '';
  let body: React.ReactNode = null;

  switch (activeObject) {
    case 'about-overview': {
      eyebrow = ABOUT.eyebrow;
      heading = ABOUT.heading;
      body = (
        <>
          <div className="panel-inline-fact">{ABOUT.inlineStat}</div>
          <p className="panel-p">{ABOUT.bio}</p>
          <p className="panel-p">{ABOUT.nowLine}</p>
          <SectionHead title="Sections" />
          <PanelLinksLedger links={ABOUT.ledgerLinks} />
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
          {b.stats && (
            <>
              <SectionHead title="Benchmarks" />
              <StatLedger stats={b.stats} />
            </>
          )}
          <SectionHead title="Coursework ledger" />
          <CourseworkLedger terms={b.courseLedger} />
          <SectionHead title="Actions" />
          <LedgerActions
            rows={[
              {
                label: 'Sit at working terminal — type "help"',
                primary: true,
                onClick: () => selectObject('cs-stool'),
              },
              ...b.links.map((lk) =>
                lk.flyTo
                  ? { label: lk.label, onClick: () => selectObject(lk.flyTo!) }
                  : { label: lk.label, href: lk.href, external: lk.external }
              ),
            ]}
          />
        </>
      );
      break;
    }

      case 'cs-rack': {
      eyebrow = SKILLS.eyebrow;
      heading = SKILLS.heading;
      body = (
        <>
          <SectionHead title="Grouped inventory & evidence" />
          <div className="skills-ledger">
            {SKILLS.groups.map((grp) => (
              <div
                key={grp.id}
                data-skill-group={grp.id}
                className={`skills-ledger-row ${activeSkillGroupId === grp.id ? 'is-active' : ''}`}
              >
                <div className="skills-ledger-cat">{grp.rackLabel}</div>
                <div className="skills-ledger-grid">
                  {grp.items.map((item) => {
                    const tier = grp.tiers?.[item];
                    const proof = grp.proofs?.[item];
                    return (
                      <div key={item} className="skills-ledger-item">
                        <span className="skills-ledger-token">{item}</span>
                        {tier && <span className="skills-tier-tag">{tier}</span>}
                        {proof && (
                          <button
                            type="button"
                            className="skills-proof-btn"
                            onClick={() => selectObject(proof.objectKey, proof.subId)}
                          >
                            {proof.label} →
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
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
          {b.stats && (
            <>
              <SectionHead title="Research metrics" />
              <StatLedger stats={b.stats} />
            </>
          )}
          <SectionHead title="Coursework ledger" />
          <CourseworkLedger terms={b.courseLedger} />
          <SectionHead title="Related" />
          <LedgerActions
            rows={[
              {
                label: 'WISCURDS — LLM proxy methodology in Research',
                onClick: () => selectLab('wiscurds'),
              },
              {
                label: 'WISCURDS — Role & dates in Experience',
                onClick: () => selectRole('wiscurds'),
              },
            ]}
          />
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
          <SectionHead title="Coursework ledger" />
          <CourseworkLedger terms={b.courseLedger} />
          <SectionHead title="Applications" />
          <LedgerActions
            rows={[
              {
                label: 'WISCURDS factor analysis in Research',
                onClick: () => selectLab('wiscurds'),
              },
              {
                label: 'MindMesh EEG manifold decoding',
                onClick: () => selectProject('mindmesh'),
              },
              {
                label: 'Pre-Snap Predictor homography projection',
                onClick: () => selectProject('defensive-predictor'),
              },
            ]}
          />
        </>
      );
      break;
    }

    case 'experience-shelf': {
      const role = ROLES.find((r) => r.id === activeRoleId) || ROLES[0];
      const roleIdx = ROLES.findIndex((r) => r.id === role.id) + 1;
      const matchingLab = RESEARCH_LABS.find((l) => l.experienceRoleId === role.id);
      eyebrow = `ROLE ${String(roleIdx).padStart(2, '0')} — EXPERIENCE`;
      heading = role.title;
      body = (
        <>
          {role.lede && <div className="panel-outcome-lead">{role.lede}</div>}
          <div className="role-meta-line">
            <span>
              {role.org} · {role.location}
            </span>
            <span className="date-plain">{role.dates}</span>
          </div>
          <div className="role-concurrency-note">
            Concurrent schedule: university research (Present) runs part-time during terms; summer internships run full-time May–Aug.
          </div>
          {role.paragraphs.map((p, i) => (
            <p key={i} className="panel-p">
              {p}
            </p>
          ))}
          <SectionHead title="Outcomes" />
          <StatLedger stats={role.stats} />
          <SectionHead title="Links" />
          <PanelLinksLedger
            links={[
              ...(matchingLab
                ? [
                    {
                      label: `Research design & limitations in Research (${matchingLab.orgShort})`,
                      href: `#/research/${matchingLab.id}`,
                      flyTo: 'research-bench' as ObjectKey,
                    },
                  ]
                : []),
              ...role.links,
            ]}
          />
          <SectionHead title="All roles (01–06)" />
          <div className="ledger-switcher" role="tablist" aria-label="Select role">
            {ROLES.map((r, i) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={r.id === role.id}
                className={`ledger-switch-row ${r.id === role.id ? 'is-active' : ''}`}
                onClick={() => selectRole(r.id)}
              >
                <span className="ledger-row-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ledger-switch-lbl">{r.org}</span>
                <span className="ledger-switch-meta">{r.dates}</span>
              </button>
            ))}
          </div>
        </>
      );
      break;
    }

    case 'research-bench': {
      const lab = RESEARCH_LABS.find((l) => l.id === activeLabId) || RESEARCH_LABS[0];
      eyebrow = `RESEARCH — ${lab.num} OF ${String(RESEARCH_LABS.length).padStart(2, '0')}`;
      heading = lab.name;
      const specFields = [
        { k: 'QUESTION', v: lab.question },
        { k: 'METHODS', v: lab.methods },
        { k: 'DATA', v: lab.data },
        { k: 'MODEL', v: lab.model },
        { k: 'EVALUATION', v: lab.evaluation },
        { k: 'RESULTS', v: lab.results },
        { k: 'STATUS', v: lab.status },
        { k: 'LIMITATIONS', v: lab.limitations },
      ];
      body = (
        <>
          {lab.lede && <div className="panel-outcome-lead">{lab.lede}</div>}
          <div className="panel-inline-fact">{lab.focus}</div>
          <div className="role-concurrency-note">
            2 research labs (AEPO, IDiA) + 3 research and engineering programs (WISCURDS, Farm 2 Facts, SIRIS).
          </div>

          <SectionHead title="Research ledger" />
          <div className="research-ledger">
            {specFields.map((fld) => (
              <div key={fld.k} className="research-ledger-row">
                <div className="research-ledger-key">{fld.k}</div>
                <div className="research-ledger-val">{fld.v}</div>
              </div>
            ))}
          </div>

          <SectionHead title="Artifacts & cross-links" />
          <PanelLinksLedger links={lab.artifacts} />

          <SectionHead title="All research items (01–05)" />
          <div className="ledger-switcher" role="tablist" aria-label="Select research lab">
            {RESEARCH_LABS.map((l) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={l.id === lab.id}
                className={`ledger-switch-row ${l.id === lab.id ? 'is-active' : ''}`}
                onClick={() => selectLab(l.id)}
              >
                <span className="ledger-row-num">{l.num}</span>
                <span className="ledger-switch-lbl">{l.name}</span>
                <span className="ledger-switch-meta">{l.status.split(' ')[0]}</span>
              </button>
            ))}
          </div>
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
          <div className="proj-meta-line">{proj.metaLine}</div>
          <div className="panel-outcome-lead">{proj.lede}</div>
          {proj.inDevelopment && <div className="dev-badge">In development</div>}
          <LedgerActions
            rows={[
              ...(proj.demoUrl
                ? [{ label: proj.demoLabel || 'Open live visualizer', href: proj.demoUrl, external: true, primary: true }]
                : []),
              ...(proj.githubUrl
                ? [{ label: 'Source on GitHub', href: proj.githubUrl, external: true }]
                : []),
              {
                label: 'Read full case study',
                href: proj.caseStudyUrl,
                external: true,
              },
            ]}
          />
          <SectionHead title="01 Question / Context" />
          <p className="panel-p">{proj.questionContext}</p>

          <SectionHead title="02 Architecture" />
          {proj.figure && (
            <figure className="project-figure-plate">
              <img key={proj.figure.src} src={proj.figure.src} alt={proj.figure.alt} loading="eager" decoding="sync" />
              <figcaption>{proj.figure.caption}</figcaption>
            </figure>
          )}
          {proj.asciiDiagram && (
            <pre className="project-ascii" aria-label={`${proj.name} architecture layout`}>
              {proj.asciiDiagram}
            </pre>
          )}

          <SectionHead title="03 Method" />
          <div className="research-ledger" role="table" aria-label="Engineering method">
            {proj.methodRows.map((row) => (
              <div key={row.label} className="research-ledger-row" role="row">
                <div className="research-ledger-key" role="rowheader">
                  {row.label}
                </div>
                <div className="research-ledger-val" role="cell">
                  {row.value}
                </div>
              </div>
            ))}
          </div>

          <SectionHead title="04 Measurements" />
          <StatLedger stats={proj.stats} />
          <div className="bench-table-wrap">
            <table className="bench-table" aria-label={`${proj.name} benchmarks`}>
              {proj.benchmarkTable.caption && <caption>{proj.benchmarkTable.caption}</caption>}
              <thead>
                <tr>
                  {proj.benchmarkTable.columns.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {proj.benchmarkTable.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <SectionHead title="05 Limitations / Status" />
          <div className="project-limits">
            {proj.statusLimitations.map((line, li) => (
              <p key={li} className="panel-p">
                {line}
              </p>
            ))}
          </div>
        </>
      );
      break;
    }

    case 'reading-shelf': {
      eyebrow = `READING — 20 BOOKS`;
      heading = `Reading`;
      body = (
        <>
          <p className="panel-p">
            <strong>{WRITING_META.heading}</strong> ({REFLECTIONS.length}) — {WRITING_META.tagline}
          </p>
          <div className="reading-list">
            {REFLECTIONS.map((ref, idx) => {
              const isHighlighted = activeReflectionSlug === ref.slug;
              return (
                <div
                  key={ref.slug}
                  data-slug={ref.slug}
                  className={`reading-card ${isHighlighted ? 'is-active' : ''}`}
                >
                  <button
                    type="button"
                    className="reading-card-trigger"
                    onClick={() => selectReflection(ref.slug)}
                  >
                    <div className="reading-card-top">
                      <span className="reading-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="reading-title">{ref.title}</span>
                      <span className="reading-date">{ref.date}</span>
                    </div>
                    <div className="reading-author">{ref.author}</div>
                    <div className="reading-verdict">“{ref.verdict}”</div>
                  </button>
                  {isHighlighted && (
                    <LedgerActions
                      rows={[
                        {
                          label: `Read full essay — ${ref.title}`,
                          href: ref.url,
                          external: true,
                          primary: true,
                        },
                      ]}
                    />
                  )}
                </div>
              );
            })}
          </div>
          <LedgerActions
            rows={[
              {
                label: 'Open external writing index',
                href: WRITING_META.indexUrl,
                external: true,
              },
            ]}
          />
        </>
      );
      break;
    }

    case 'wall-frames': {
      eyebrow = EDUCATION.eyebrow;
      heading = EDUCATION.heading;
      body = (
        <>
          <div className="panel-inline-fact">{EDUCATION.inlineStat}</div>

          <SectionHead title="University of Wisconsin–Madison" />
          <div className="edu-block">
            <div className="edu-head">
              <span className="edu-org">{EDUCATION.uwMadison.institution}</span>
              <span className="date-plain">{EDUCATION.uwMadison.dates}</span>
            </div>
            <p className="panel-p">{EDUCATION.uwMadison.degrees}</p>
            <p className="panel-p">{EDUCATION.uwMadison.certificate}</p>
          </div>

          <SectionHead title="Coursework ledger by term" />
          <CourseworkLedger terms={COURSEWORK_LEDGER} />

          <details
            className="cert-details"
            data-anchor="certs"
            id="certs"
            open={activePanelAnchor === 'certs'}
          >
            <summary className="cert-summary">
              <span>Compliance &amp; coursework ({EDUCATION.certifications.length})</span>
              <span className="cert-summary-hint">Click to expand dates &amp; issuers</span>
            </summary>
            <div className="cert-ledger">
              {EDUCATION.certifications.map((cert, ci) => (
                <div key={cert.title} className="cert-ledger-row">
                  <span className="ledger-row-num">{String(ci + 1).padStart(2, '0')}</span>
                  <div className="cert-ledger-main">
                    <div className="cert-ledger-title">{cert.title}</div>
                    <div className="cert-ledger-issuer">{cert.issuer}</div>
                  </div>
                  <span className="cert-ledger-date">{cert.date}</span>
                </div>
              ))}
            </div>
          </details>

          <SectionHead title="Pre-college & leadership" />
          <div className="edu-block">
            <div className="edu-head">
              <span className="edu-org">{EDUCATION.cmu.institution}</span>
              <span className="date-plain">{EDUCATION.cmu.dates}</span>
            </div>
            <p className="panel-p">
              {EDUCATION.cmu.program} · {EDUCATION.cmu.course}
            </p>
          </div>

          <div className="edu-block">
            <div className="edu-head">
              <span className="edu-org">{EDUCATION.eagleScout.title}</span>
              <span className="date-plain">{EDUCATION.eagleScout.dates}</span>
            </div>
            <p className="panel-p">{EDUCATION.eagleScout.summary}</p>
            <StatLedger stats={EDUCATION.eagleScout.stats} />
            <LedgerActions
              rows={[
                {
                  label: 'Read Eagle Scout case study',
                  href: EDUCATION.eagleScout.caseStudyUrl,
                  external: true,
                },
              ]}
            />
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
          <div className="panel-inline-fact">{CONTACT.inlineStat}</div>
          <p className="panel-p">{CONTACT.body}</p>
          <SectionHead title="Direct channels" />
          <LedgerActions
            rows={[
              {
                label: 'Open Resume PDF viewer',
                primary: true,
                onClick: () => selectObject('resume-clipboard'),
              },
              {
                label: `Email — ${CONTACT.email}`,
                rightText: copied ? 'Copied ✓' : 'Copy',
                onClick: () => {
                  navigator.clipboard?.writeText(CONTACT.email).catch(() => {});
                  setCopied(true);
                  announce(`Copied email ${CONTACT.email}`);
                  setTimeout(() => setCopied(false), 1600);
                },
              },
              ...CONTACT.links.map((lk) => ({
                label: `${lk.label} — ${lk.value}`,
                href: lk.href,
                external: true,
              })),
            ]}
          />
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
                className="resume-ctrl-btn"
                onClick={() => setPdfZoom((z) => (z === 'fit' ? 85 : Math.max(60, z - 20)))}
                aria-label="Zoom out resume"
              >
                −
              </button>
              <button
                type="button"
                className={`resume-ctrl-btn ${!resumeTextMode && pdfZoom === 'fit' ? 'is-active' : ''}`}
                aria-pressed={!resumeTextMode && pdfZoom === 'fit'}
                onClick={() => {
                  setResumeTextMode(false);
                  setPdfZoom('fit');
                }}
              >
                {pdfZoom === 'fit' ? 'Fit' : `${pdfZoom}%`}
              </button>
              <button
                type="button"
                className="resume-ctrl-btn"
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
              className={`resume-ctrl-btn ${resumeTextMode ? 'is-active' : ''}`}
              aria-pressed={resumeTextMode}
              onClick={() => setResumeTextMode((v) => !v)}
            >
              {resumeTextMode ? 'PDF view' : 'Plain text'}
            </button>
            <a
              className="resume-ctrl-btn resume-ctrl-primary"
              href={CONTACT.resume.localPdfPath}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF ↗
            </a>
          </div>
          {!resumeTextMode && pdfZoom !== 'fit' && pdfZoom > 100 && (
            <div className="resume-scroll-hint">Scroll bar or Shift + Wheel to pan</div>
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
          <LedgerActions
            rows={[
              {
                label: CONTACT.connectome.linkLabel,
                href: CONTACT.connectome.href,
                primary: true,
              },
            ]}
          />
        </>
      );
      break;
    }

    default:
      break;
  }

  const activeProjectDataAttr = activeObject === 'projects-table' ? (activeProjectId || PROJECTS[0].id) : undefined;

  return (
    <aside
      className={`detail-panel ${isWide ? 'wide' : ''} ${tourActive ? 'tour-active' : ''}`}
      data-project={activeProjectDataAttr}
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

      {tourActive && (
        <div className="tour-banner" role="note">
          {tourMode === 'recruiter'
            ? 'Walkthrough · 5 stops: Experience → Research → Projects → Skills → Contact'
            : 'Full Walkthrough · 11 sections: About → Education'}
        </div>
      )}

      {activeObject === 'projects-table' && (
        <nav className="panel-sticky-tabs" role="tablist" aria-label="Switch project">
          {PROJECTS.map((p, i) => {
            const shortName = p.id === 'defensive-predictor' ? 'Pre-Snap' : p.name.split(':')[0];
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === activeProjectId}
                className={`sticky-proj-tab ${p.id === activeProjectId ? 'is-active' : ''}`}
                onClick={() => selectProject(p.id)}
              >
                <span className="sticky-proj-num">{String(i + 1).padStart(2, '0')}</span>
                <span>{shortName}</span>
              </button>
            );
          })}
        </nav>
      )}

      <div className="panel-scroll-wrap">
        <div className="panel-scroll" ref={scrollRef}>
          {body}
        </div>
      </div>

      <div className="panel-footer">
        {prevLabel ? (
          <button type="button" className="tour-link-btn" onClick={prevObject}>
            ← {prevLabel}
          </button>
        ) : (
          <span className="tour-link-spacer" />
        )}
        {tourActive && (
          <button type="button" className="tour-link-btn tour-end-btn" onClick={endTour}>
            End tour
          </button>
        )}
        <button type="button" className="tour-link-btn" onClick={nextObject}>
          {nextLabel === 'Restart tour' ? 'Restart tour ↺' : `${nextLabel} →`}
        </button>
      </div>
    </aside>
  );
}
