import { useState } from 'react';
import { CONTENTS_ITEMS } from '../content/phase1Data';
import { ACCENTS, SITE } from '../content/site';
import { useLabStore } from '../store/useLabStore';

export function ContentsIndex() {
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const toggleContents = useLabStore((s) => s.toggleContents);
  const selectObject = useLabStore((s) => s.selectObject);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const toggleLabels = useLabStore((s) => s.toggleLabels);
  const seated = useLabStore((s) => s.seated);

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  if (seated) return null;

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
          {CONTENTS_ITEMS.map((item) => {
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
                        onClick={() => selectObject(sub.objectKey)}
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
          <button
            type="button"
            className="labels-toggle-btn"
            aria-pressed={labelsOn}
            onClick={toggleLabels}
          >
            Labels: {labelsOn ? 'On' : 'Off'}
          </button>
          <a
            className="classic-link"
            href={SITE.classicViewUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Classic view ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
