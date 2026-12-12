import { SITE } from '../content/site';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { EDUCATION } from '../content/education';
import { ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

interface ContentsSubItem {
  id: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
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
  const selectProject = useLabStore((s) => s.selectProject);
  const selectReflection = useLabStore((s) => s.selectReflection);
  const startTour = useLabStore((s) => s.startTour);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const seated = useLabStore((s) => s.seated);

  if (seated || !contentsOpen) return null;

  const items: ContentsEntry[] = [
    { num: '01', label: 'ABOUT', objectKey: 'about-overview' },
    { num: '02', label: 'COMPUTER SCIENCE', objectKey: 'cs-terminal' },
    { num: '03', label: 'STATISTICS', objectKey: 'stats-table' },
    { num: '04', label: 'MATHEMATICS', objectKey: 'math-chalkboard' },
    { num: '05', label: 'SKILLS', objectKey: 'cs-rack' },
    {
      num: '06',
      label: 'EXPERIENCE',
      count: ROLES.length,
      objectKey: 'experience-shelf',
      subItems: ROLES.map((r) => ({
        id: r.id,
        label: r.orgShort,
        isActive: panelOpen && activeObject === 'experience-shelf' && activeRoleId === r.id,
        onClick: () => selectRole(r.id),
      })),
    },
    {
      num: '07',
      label: 'PROJECTS',
      count: PROJECTS.length,
      objectKey: 'projects-table',
      subItems: PROJECTS.map((p) => ({
        id: p.id,
        label: p.name.split(':')[0].toUpperCase(),
        isActive: panelOpen && activeObject === 'projects-table' && activeProjectId === p.id,
        onClick: () => selectProject(p.id),
      })),
    },
    {
      num: '08',
      label: 'READING',
      count: REFLECTIONS.length,
      objectKey: 'reading-shelf',
      subItems: [
        {
          id: 'all',
          label: 'ALL REFLECTIONS',
          isActive: panelOpen && activeObject === 'reading-shelf' && !activeReflectionSlug,
          onClick: () => selectObject('reading-shelf'),
        },
        ...REFLECTIONS.map((ref, idx) => ({
          id: ref.slug,
          label: `${String(idx + 1).padStart(2, '0')} ${ref.title.toUpperCase()}`,
          isActive: panelOpen && activeObject === 'reading-shelf' && activeReflectionSlug === ref.slug,
          onClick: () => selectReflection(ref.slug),
        })),
      ],
    },
    {
      num: '09',
      label: 'EDUCATION + CERTS',
      count: EDUCATION.certifications.length,
      objectKey: 'wall-frames',
    },
    {
      num: '10',
      label: 'CONTACT & RESUME',
      objectKey: 'front-desk',
      matchObjects: ['front-desk', 'resume-clipboard'],
      subItems: [
        {
          id: 'contact',
          label: 'CONTACT',
          isActive: panelOpen && activeObject === 'front-desk',
          onClick: () => selectObject('front-desk'),
        },
        {
          id: 'resume',
          label: 'RESUME',
          isActive: panelOpen && activeObject === 'resume-clipboard',
          onClick: () => selectObject('resume-clipboard'),
        },
      ],
    },
  ];

  return (
    <aside className="contents-shell" id="lab-nav" aria-label="Lab contents index">
      <div className="contents-panel">
        <div className="contents-header">
          <div>
            <div className="contents-eyebrow">// INDEX — DHRUV KITHANY</div>
            <h2 className="contents-title">Contents</h2>
          </div>
          <button
            type="button"
            className="contents-close-btn"
            onClick={toggleContents}
            aria-label="Collapse contents index"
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
                <div className={`contents-row ${isActiveRow ? 'active' : ''}`}>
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
                  </button>
                  {hasSub && (
                    <button
                      type="button"
                      className="contents-chevron-btn"
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${item.label}`}
                      aria-expanded={isOpen}
                      onClick={() => toggleAccordion(item.num)}
                    >
                      {isOpen ? '▾' : '▸'}
                    </button>
                  )}
                </div>

                {hasSub && isOpen && item.subItems && (
                  <div className="contents-sublist">
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        className={`contents-subbtn ${sub.isActive ? 'active' : ''}`}
                        onClick={sub.onClick}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="contents-footer">
          <button type="button" className="contents-footer-btn" onClick={startTour}>
            GUIDED TOUR
          </button>
          <a className="contents-footer-link" href={SITE.classicViewUrl}>
            CLASSIC VIEW ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
