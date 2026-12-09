import { useState } from 'react';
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
  subItems?: { id: string; label: string; onClick: () => void }[];
}

export function ContentsIndex() {
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const toggleContents = useLabStore((s) => s.toggleContents);
  const selectObject = useLabStore((s) => s.selectObject);
  const selectRole = useLabStore((s) => s.selectRole);
  const selectProject = useLabStore((s) => s.selectProject);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const toggleLabels = useLabStore((s) => s.toggleLabels);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const toggleLighting = useLabStore((s) => s.toggleLighting);
  const seated = useLabStore((s) => s.seated);

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  if (seated) return null;

  // QA #11: Every section reachable from Contents with derived counts only
  const items: ContentsEntry[] = [
    { num: '01', label: 'About (CS)', accent: 'cs', objectKey: 'cs-terminal' },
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
      subItems: [
        { id: 'contact', label: 'Contact', onClick: () => selectObject('front-desk') },
        { id: 'resume', label: 'Resume', onClick: () => selectObject('resume-clipboard') },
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
            const isOpen = Boolean(expanded[item.num]);

            return (
              <div key={item.num}>
                <button
                  type="button"
                  className="contents-row-btn"
                  onClick={() => {
                    selectObject(item.objectKey);
                    if (hasSub) {
                      setExpanded((prev) => ({ ...prev, [item.num]: !prev[item.num] }));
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
                        className="contents-subbtn"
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
            <button
              type="button"
              className="labels-toggle-btn"
              aria-pressed={lightingPreset === 'day'}
              onClick={toggleLighting}
            >
              {lightingPreset === 'night' ? 'Night shift' : 'Day shift'}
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
