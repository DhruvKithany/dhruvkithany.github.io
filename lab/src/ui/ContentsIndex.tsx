import { useEffect, useState } from 'react';
import { ACCENTS, SITE } from '../content/site';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { AccentKey, ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

interface ContentsEntry {
  num: string;
  label: string;
  accent: AccentKey;
  objectKey: ObjectKey;
  matchObjects?: ObjectKey[];
  subItems?: { id: string; label: string; isActive: boolean; onClick: () => void }[];
}

export function ContentsIndex() {
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const toggleContents = useLabStore((s) => s.toggleContents);
  const selectObject = useLabStore((s) => s.selectObject);
  const selectRole = useLabStore((s) => s.selectRole);
  const selectProject = useLabStore((s) => s.selectProject);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const toggleLabels = useLabStore((s) => s.toggleLabels);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const setLightingPreset = useLabStore((s) => s.setLightingPreset);
  const seated = useLabStore((s) => s.seated);

  // N4: Single-open accordion so 07-09 always stay reachable without overflowing
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  // Sync accordion gently when user jumps via hotspot or tour
  useEffect(() => {
    if (!panelOpen) return;
    if (activeObject === 'experience-shelf') setOpenGroup('05');
    else if (activeObject === 'projects-table') setOpenGroup('06');
    else if (activeObject === 'front-desk' || activeObject === 'resume-clipboard') setOpenGroup('09');
  }, [activeObject, panelOpen]);

  if (seated) return null;

  const items: ContentsEntry[] = [
    { num: '01', label: 'About', accent: 'cs', objectKey: 'cs-terminal' },
    { num: '02', label: 'Statistics', accent: 'stats', objectKey: 'stats-table' },
    { num: '03', label: 'Mathematics', accent: 'math', objectKey: 'math-chalkboard' },
    { num: '04', label: 'Skills', accent: 'cs', objectKey: 'cs-rack' },
    {
      num: '05',
      label: `Experience (${ROLES.length})`,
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
      num: '06',
      label: `Projects (${PROJECTS.length})`,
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
      num: '07',
      label: `Reading (${REFLECTIONS.length})`,
      accent: 'reading',
      objectKey: 'reading-shelf',
    },
    { num: '08', label: 'Education', accent: 'education', objectKey: 'wall-frames' },
    {
      num: '09',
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
          <h2 className="contents-title">Contents</h2>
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
            const isOpen = openGroup === item.num;
            const isActiveRow =
              panelOpen &&
              (activeObject === item.objectKey ||
                Boolean(item.matchObjects && activeObject && item.matchObjects.includes(activeObject)));

            return (
              <div key={item.num}>
                <button
                  type="button"
                  className={`contents-row-btn ${isActiveRow ? 'active' : ''}`}
                  style={{ '--row-accent': ACCENTS[item.accent] } as React.CSSProperties}
                  aria-current={isActiveRow ? 'true' : undefined}
                  onClick={() => {
                    // N4: Parent always opens first child cleanly (matching presets) + single accordion
                    selectObject(item.objectKey);
                    if (hasSub) {
                      setOpenGroup((prev) => (prev === item.num ? null : item.num));
                    } else {
                      setOpenGroup(null);
                    }
                  }}
                >
                  <span className="contents-num" style={{ color: ACCENTS[item.accent] }}>
                    {item.num}
                  </span>
                  <span className="contents-label">{item.label}</span>
                  <span className="contents-arrow" aria-hidden="true">
                    {hasSub ? (isOpen ? '▾' : '▸') : '↗'}
                  </span>
                </button>

                {hasSub && isOpen && item.subItems && (
                  <div className="contents-sublist">
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        className={`contents-subbtn ${sub.isActive ? 'active' : ''}`}
                        style={{ '--row-accent': ACCENTS[item.accent] } as React.CSSProperties}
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
          {/* N10: Explicit segmented lighting selector showing both Night & Day with active state */}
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
