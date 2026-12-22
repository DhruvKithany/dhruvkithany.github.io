import { useEffect, useRef, useState } from 'react';
import { ROLES } from '../content/roles';
import { RESEARCH_LABS } from '../content/research';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { CONTACT } from '../content/contact';
import { VIEWPOINTS } from '../content/site';
import { ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

interface ContentsSubItem {
  id: string;
  label: string;
  isActive?: boolean;
  href?: string;
  onClick?: () => void;
}

interface ContentsEntry {
  num: string;
  label: string;
  count?: number;
  objectKey: ObjectKey;
  matchObjects?: ObjectKey[];
  subItems?: ContentsSubItem[];
}

export function ContentsIndex() {
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const toggleContents = useLabStore((s) => s.toggleContents);
  const openAccordion = useLabStore((s) => s.openAccordion);
  const toggleAccordion = useLabStore((s) => s.toggleAccordion);
  const selectObject = useLabStore((s) => s.selectObject);
  const selectRole = useLabStore((s) => s.selectRole);
  const selectLab = useLabStore((s) => s.selectLab);
  const selectProject = useLabStore((s) => s.selectProject);
  const selectReflection = useLabStore((s) => s.selectReflection);
  const announce = useLabStore((s) => s.announce);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeLabId = useLabStore((s) => s.activeLabId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const seated = useLabStore((s) => s.seated);
  const activeViewpoint = useLabStore((s) => s.activeViewpoint);
  const enterViewpoint = useLabStore((s) => s.enterViewpoint);
  const startTour = useLabStore((s) => s.startTour);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  const checkScroll = () => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollDown(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
  };

  useEffect(() => {
    if (seated || !contentsOpen) return;
    checkScroll();
    const id = window.requestAnimationFrame(checkScroll);
    const tid = window.setTimeout(checkScroll, 60);
    const el = listRef.current;
    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(checkScroll);
      ro.observe(el);
    }
    if (el && typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(checkScroll);
      mo.observe(el, { childList: true, subtree: true });
    }
    window.addEventListener('resize', checkScroll);
    return () => {
      window.cancelAnimationFrame(id);
      window.clearTimeout(tid);
      ro?.disconnect();
      mo?.disconnect();
      window.removeEventListener('resize', checkScroll);
    };
  }, [contentsOpen, openAccordion, seated]);

  if (seated || !contentsOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT.email).catch(() => {});
    setCopiedEmail(true);
    announce(`Copied email ${CONTACT.email}`);
    window.setTimeout(() => setCopiedEmail(false), 1600);
  };

  // Canonical 11-section order matching Presets, Tour, Footer Prev/Next, and About
  const items: ContentsEntry[] = [
    { num: '01', label: 'About', objectKey: 'about-overview' },
    {
      num: '02',
      label: 'Computer Science',
      objectKey: 'cs-terminal',
      matchObjects: ['cs-terminal', 'cs-stool'],
      subItems: [
        {
          id: 'cs-ledger',
          label: 'Coursework ledger (9 terms)',
          isActive: panelOpen && activeObject === 'cs-terminal',
          onClick: () => selectObject('cs-terminal'),
        },
        {
          id: 'cs-stool',
          label: 'Sit at CRT terminal',
          isActive: panelOpen && activeObject === 'cs-stool',
          onClick: () => selectObject('cs-stool'),
        },
      ],
    },
    { num: '03', label: 'Statistics', objectKey: 'stats-table' },
    { num: '04', label: 'Mathematics', objectKey: 'math-chalkboard' },
    {
      num: '05',
      label: 'Experience',
      count: ROLES.length,
      objectKey: 'experience-shelf',
      subItems: ROLES.map((r, i) => ({
        id: r.id,
        label: `${String(i + 1).padStart(2, '0')}  ${r.org} — ${r.title}`,
        isActive: panelOpen && activeObject === 'experience-shelf' && activeRoleId === r.id,
        onClick: () => selectRole(r.id),
      })),
    },
    {
      num: '06',
      label: 'Research',
      count: RESEARCH_LABS.length,
      objectKey: 'research-bench',
      subItems: RESEARCH_LABS.map((lab) => ({
        id: lab.id,
        label: `${lab.num}  ${lab.orgShort} — ${lab.focus}`,
        isActive: panelOpen && activeObject === 'research-bench' && activeLabId === lab.id,
        onClick: () => selectLab(lab.id),
      })),
    },
    {
      num: '07',
      label: 'Projects',
      count: PROJECTS.length,
      objectKey: 'projects-table',
      subItems: PROJECTS.map((p, idx) => ({
        id: p.id,
        label: `${String(idx + 1).padStart(2, '0')}  ${p.name}`,
        isActive: panelOpen && activeObject === 'projects-table' && activeProjectId === p.id,
        onClick: () => selectProject(p.id),
      })),
    },
    {
      num: '08',
      label: 'Reading',
      count: REFLECTIONS.length,
      objectKey: 'reading-shelf',
      subItems: [
        {
          id: 'all',
          label: 'All 20 written reflections',
          isActive: panelOpen && activeObject === 'reading-shelf' && !activeReflectionSlug,
          onClick: () => selectObject('reading-shelf'),
        },
        ...REFLECTIONS.map((ref, idx) => ({
          id: ref.slug,
          label: `${String(idx + 1).padStart(2, '0')}  ${ref.title}`,
          isActive: panelOpen && activeObject === 'reading-shelf' && activeReflectionSlug === ref.slug,
          onClick: () => selectReflection(ref.slug),
        })),
      ],
    },
    {
      num: '09',
      label: 'Contact',
      objectKey: 'front-desk',
      matchObjects: ['front-desk', 'resume-clipboard'],
      subItems: [
        {
          id: 'contact',
          label: 'Contact details',
          isActive: panelOpen && activeObject === 'front-desk',
          onClick: () => selectObject('front-desk'),
        },
        {
          id: 'resume',
          label: 'Resume PDF viewer',
          isActive: panelOpen && activeObject === 'resume-clipboard',
          onClick: () => selectObject('resume-clipboard'),
        },
        {
          id: 'email',
          label: copiedEmail ? `Copied ✓ (${CONTACT.email})` : `Copy email (${CONTACT.email})`,
          isActive: copiedEmail,
          onClick: handleCopyEmail,
        },
        {
          id: 'github',
          label: 'GitHub ↗',
          href: CONTACT.links[0].href,
        },
        {
          id: 'linkedin',
          label: 'LinkedIn ↗',
          href: CONTACT.links[1].href,
        },
      ],
    },
    {
      num: '10',
      label: 'Skills',
      count: 36,
      objectKey: 'cs-rack',
    },
    {
      num: '11',
      label: 'Education',
      count: 3,
      objectKey: 'wall-frames',
    },
  ];

  return (
    <aside className="contents-shell" id="lab-nav" aria-label="Contents">
      <div className="contents-panel">
        <div className="contents-header">
          <div className="contents-header-title">CONTENTS — SECTIONS</div>
          <button
            type="button"
            className="contents-close-btn"
            onClick={toggleContents}
            aria-label="Collapse contents"
            aria-expanded="true"
          >
            ×
          </button>
        </div>

        <div className="contents-list-wrap">
          <div className="contents-list" ref={listRef} onScroll={checkScroll}>
            {items.map((item) => {
              const hasSub = Boolean(item.subItems && item.subItems.length > 0);
              const isOpen = openAccordion === item.num;
              const isActiveRow =
                panelOpen &&
                (activeObject === item.objectKey ||
                  Boolean(item.matchObjects && activeObject && item.matchObjects.includes(activeObject)));

              return (
                <div key={item.objectKey} className="contents-group">
                  <div className={`contents-row ${isActiveRow ? 'is-active' : ''}`}>
                    <button
                      type="button"
                      className="contents-row-btn"
                      aria-current={isActiveRow ? 'true' : undefined}
                      onClick={() => selectObject(item.objectKey)}
                    >
                      <span className="contents-label">{item.label}</span>
                      {typeof item.count === 'number' && (
                        <span className="contents-count">{item.count}</span>
                      )}
                    </button>
                    {hasSub && (
                      <button
                        type="button"
                        className={`contents-chevron-btn ${isOpen ? 'open' : ''}`}
                        aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${item.label}`}
                        aria-expanded={isOpen}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleAccordion(item.num);
                        }}
                      >
                        <span aria-hidden="true">{isOpen ? '▾' : '▸'}</span>
                      </button>
                    )}
                  </div>

                  {hasSub && isOpen && item.subItems && (
                    <div className="contents-sublist">
                      {item.subItems.map((sub) =>
                        sub.href ? (
                          <a
                            key={sub.id}
                            className="contents-subbtn"
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {sub.label}
                          </a>
                        ) : (
                          <button
                            key={sub.id}
                            type="button"
                            className={`contents-subbtn ${sub.isActive ? 'is-active' : ''}`}
                            onClick={sub.onClick}
                          >
                            {sub.label}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="contents-viewpoints" role="group" aria-label="Standing viewpoints">
              <div className="contents-vp-head">VIEWPOINTS</div>
              <div className="contents-vp-list">
                {VIEWPOINTS.map((vp) => (
                  <button
                    key={vp.id}
                    type="button"
                    className={`contents-vp-btn ${activeViewpoint === vp.id ? 'is-active' : ''}`}
                    aria-pressed={activeViewpoint === vp.id}
                    onClick={() => enterViewpoint(vp.id)}
                  >
                    {vp.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {canScrollDown && (
            <button
              type="button"
              className="contents-scroll-hint"
              onClick={() => listRef.current?.scrollBy({ top: 180, behavior: 'smooth' })}
              aria-label="Scroll contents list down"
            >
              More below ↓
            </button>
          )}
        </div>

        <div className="contents-footer">
          <button
            type="button"
            className="contents-footer-btn"
            onClick={handleCopyEmail}
          >
            {copiedEmail ? 'Copied ✓' : CONTACT.email}
          </button>
          <button
            type="button"
            className="contents-footer-btn"
            onClick={() => startTour('full')}
            title="Walk all 11 sections"
          >
            Full walkthrough (11)
          </button>
        </div>
      </div>
    </aside>
  );
}
