import { ACCENTS, SITE } from '../content/site';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { AccentKey, ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

interface ContentsSubItem {
  id: string;
  label: string;
  meta?: string;
  isActive: boolean;
  onClick: () => void;
}

interface ContentsEntry {
  num: string;
  label: string;
  count?: number;
  accent: AccentKey;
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
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const toggleLabels = useLabStore((s) => s.toggleLabels);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const setLightingPreset = useLabStore((s) => s.setLightingPreset);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

  const items: ContentsEntry[] = [
    { num: '01', label: 'About', accent: 'neutral', objectKey: 'about-overview' },
    { num: '02', label: 'Computer Science', accent: 'cs', objectKey: 'cs-terminal' },
    { num: '03', label: 'Statistics', accent: 'stats', objectKey: 'stats-table' },
    { num: '04', label: 'Mathematics', accent: 'math', objectKey: 'math-chalkboard' },
    { num: '05', label: 'Skills', accent: 'cs', objectKey: 'cs-rack' },
    {
      num: '06',
      label: 'Experience',
      count: ROLES.length,
      accent: 'experience',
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
      label: 'Projects',
      count: PROJECTS.length,
      accent: 'projects',
      objectKey: 'projects-table',
      subItems: PROJECTS.map((p) => ({
        id: p.id,
        label: p.name.split(':')[0],
        isActive: panelOpen && activeObject === 'projects-table' && activeProjectId === p.id,
        onClick: () => selectProject(p.id),
      })),
    },
    {
      num: '08',
      label: 'Reading',
      count: REFLECTIONS.length,
      accent: 'reading',
      objectKey: 'reading-shelf',
      subItems: [
        {
          id: 'all',
          label: 'All journal entries',
          isActive: panelOpen && activeObject === 'reading-shelf' && !activeReflectionSlug,
          onClick: () => selectObject('reading-shelf'),
        },
        ...REFLECTIONS.map((ref, idx) => ({
          id: ref.slug,
          label: `${String(idx + 1).padStart(2, '0')} ${ref.title}`,
          isActive: panelOpen && activeObject === 'reading-shelf' && activeReflectionSlug === ref.slug,
          onClick: () => selectReflection(ref.slug),
        })),
      ],
    },
    { num: '09', label: 'Education', accent: 'education', objectKey: 'wall-frames' },
    {
      num: '10',
      label: 'Contact & Resume',
      accent: 'contact',
      objectKey: 'front-desk',
      matchObjects: ['front-desk', 'resume-clipboard'],
      subItems: [
        {
          id: 'contact',
          label: 'Contact',
          isActive: panelOpen && activeObject === 'front-desk',
          onClick: () => selectObject('front-desk'),
        },
        {
          id: 'resume',
          label: 'Resume',
          isActive: panelOpen && activeObject === 'resume-clipboard',
          onClick: () => selectObject('resume-clipboard'),
        },
      ],
    },
  ];

  return (
    <aside className="contents-shell" id="lab-nav" aria-label="Lab contents index">
      {!contentsOpen && (
        <button
          type="button"
          className="contents-tab-btn"
          onClick={toggleContents}
          aria-expanded="false"
        >
          Contents
        </button>
      )}

      <div className={`contents-panel ${contentsOpen ? '' : 'collapsed'}`}>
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
            aria-expanded={contentsOpen}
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
                <div
                  className={`contents-row ${isActiveRow ? 'active' : ''}`}
                  style={{ '--row-accent': ACCENTS[item.accent] } as React.CSSProperties}
                >
                  <button
                    type="button"
                    className="contents-row-btn"
                    aria-current={isActiveRow ? 'true' : undefined}
                    aria-expanded={hasSub ? isOpen : undefined}
                    onClick={() => {
                      // B4: Parent rows expand-only; leaf rows navigate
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
          <div className="contents-toggles">
            <button
              type="button"
              className="labels-toggle-btn"
              aria-pressed={labelsOn}
              onClick={toggleLabels}
            >
              Labels: {labelsOn ? 'On' : 'Off'}
            </button>
          </div>
          <div className="lighting-seg-group" role="group" aria-label="Lighting shift">
            <button
              type="button"
              className="lighting-seg-btn"
              aria-pressed={lightingPreset === 'night'}
              onClick={() => setLightingPreset('night')}
            >
              Night
            </button>
            <button
              type="button"
              className="lighting-seg-btn"
              aria-pressed={lightingPreset === 'day'}
              onClick={() => setLightingPreset('day')}
            >
              Day
            </button>
          </div>
          <a className="classic-link" href={SITE.classicViewUrl}>
            Classic view ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
