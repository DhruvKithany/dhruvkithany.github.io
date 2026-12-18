import { useState } from 'react';
import { ROLES } from '../content/roles';
import { RESEARCH_LABS } from '../content/research';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { EDUCATION } from '../content/education';
import { CONTACT } from '../content/contact';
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
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeLabId = useLabStore((s) => s.activeLabId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const seated = useLabStore((s) => s.seated);
  const startTour = useLabStore((s) => s.startTour);
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (seated || !contentsOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1600);
  };

  // Unified 01..11 Lab Directory matching Preset Ruler (01..09) + Instruments (10) + Credentials (11)
  const items: ContentsEntry[] = [
    { num: '01', label: 'About · Front Desk', objectKey: 'about-overview' },
    {
      num: '02',
      label: 'CS Bench',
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
          label: 'Sit at working terminal',
          isActive: panelOpen && activeObject === 'cs-stool',
          onClick: () => selectObject('cs-stool'),
        },
      ],
    },
    { num: '03', label: 'Statistics Bench', objectKey: 'stats-table' },
    { num: '04', label: 'Mathematics Bench', objectKey: 'math-chalkboard' },
    {
      num: '05',
      label: 'Experience · Lab Appointments',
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
      label: 'Research Bench',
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
      label: 'Prototypes · Case Studies',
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
      label: 'Reading Corner',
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
      label: 'Front Desk · Contact',
      objectKey: 'front-desk',
      matchObjects: ['front-desk', 'resume-clipboard'],
      subItems: [
        {
          id: 'contact',
          label: 'Front Desk contact',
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
    { num: '10', label: 'Instruments · Skills', count: 32, objectKey: 'cs-rack' },
    {
      num: '11',
      label: 'Credentials · Education',
      count: EDUCATION.certifications.length,
      objectKey: 'wall-frames',
    },
  ];

  return (
    <aside className="contents-shell" id="lab-nav" aria-label="Lab Directory">
      <div className="contents-panel">
        <div className="contents-header">
          <div className="contents-header-title">DIRECTORY — {items.length} STATIONS</div>
          <button
            type="button"
            className="contents-close-btn"
            onClick={toggleContents}
            aria-label="Collapse index"
            aria-expanded="true"
          >
            ×
          </button>
        </div>

        <div className="contents-list">
          {items.map((item) => {
            const hasSub = Boolean(item.subItems && item.subItems.length > 0);
            const isOpen = openAccordion === item.num;
            const isActiveRow =
              panelOpen &&
              (activeObject === item.objectKey ||
                Boolean(item.matchObjects && activeObject && item.matchObjects.includes(activeObject)));

            return (
              <div key={item.num} className="contents-group">
                <div className={`contents-row ${isActiveRow ? 'is-active' : ''}`}>
                  <button
                    type="button"
                    className="contents-row-btn"
                    aria-current={isActiveRow ? 'true' : undefined}
                    aria-expanded={hasSub ? isOpen : undefined}
                    onClick={() => {
                      if (hasSub) toggleAccordion(item.num);
                      else selectObject(item.objectKey);
                    }}
                  >
                    <span className="contents-num">{item.num}</span>
                    <span className="contents-label">{item.label}</span>
                    {typeof item.count === 'number' && (
                      <span className="contents-count">{item.count}</span>
                    )}
                    {hasSub && (
                      <span className={`contents-chevron ${isOpen ? 'open' : ''}`} aria-hidden="true">
                        {isOpen ? '▾' : '▸'}
                      </span>
                    )}
                  </button>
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
            title="Walk all 11 lab benches"
          >
            Full tour (11)
          </button>
        </div>
      </div>
    </aside>
  );
}
