import { useEffect, useId, useMemo, useState } from 'react';
import { SPECS_COPY } from '../../content/copy';
import { SPEC_GROUPS } from '../../content/specs';
import { ChevronDownIcon, CloseIcon, SearchIcon } from '../../components/Icons/Icons';
import styles from './Specs.module.css';

interface SpecsProps {
  highlightedSpecId: string | null;
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const safe = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${safe})`, 'gi');
  const parts = text.split(regex);
  const lower = trimmed.toLowerCase();

  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === lower ? (
          <mark key={idx} className={styles.mark}>
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  );
}

export function Specs({ highlightedSpecId }: SpecsProps) {
  const [query, setQuery] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'optics-finish': true,
    'display-panel': false,
    'camera-system': false,
    'silicon-power': false,
    'connectivity-software': false,
  });
  const headingId = useId();
  const searchId = useId();

  useEffect(() => {
    if (!highlightedSpecId) return;
    const ownerGroup = SPEC_GROUPS.find((group) =>
      group.entries.some((entry) => entry.id === highlightedSpecId)
    );
    if (ownerGroup) {
      setOpenGroups((prev) => ({ ...prev, [ownerGroup.id]: true }));
    }
    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(highlightedSpecId);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [highlightedSpecId]);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!trimmedQuery) return SPEC_GROUPS;
    return SPEC_GROUPS.map((group) => ({
      ...group,
      entries: group.entries.filter(
        (entry) =>
          entry.name.toLowerCase().includes(trimmedQuery) ||
          entry.value.toLowerCase().includes(trimmedQuery)
      ),
    })).filter((group) => group.entries.length > 0);
  }, [trimmedQuery]);

  return (
    <section id="specs" className={styles.section} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.headerCol}>
          <h2 id={headingId} className="type-headline">
            {SPECS_COPY.title}
          </h2>
          <div className={styles.searchWrap}>
            <label htmlFor={searchId} className="sr-only">
              {SPECS_COPY.searchLabel}
            </label>
            <SearchIcon className={styles.searchIcon} />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={SPECS_COPY.searchPlaceholder}
              className={`${styles.searchInput} squircle`}
            />
            {query && (
              <button
                type="button"
                aria-label={SPECS_COPY.clearLabel}
                className={styles.clearBtn}
                onClick={() => setQuery('')}
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </div>

        <div className={styles.groupsCol}>
          {filteredGroups.length === 0 ? (
            <p className={styles.noResults}>{SPECS_COPY.noResults}</p>
          ) : (
            filteredGroups.map((group) => {
              const isOpen = trimmedQuery.length > 0 ? true : Boolean(openGroups[group.id]);
              const triggerId = `${headingId}-btn-${group.id}`;
              const panelId = `${headingId}-panel-${group.id}`;
              return (
                <div
                  key={group.id}
                  className={`${styles.details} ${isOpen ? styles.detailsOpen : ''}`}
                >
                  <h3 className={styles.groupHeading}>
                    <button
                      id={triggerId}
                      type="button"
                      className={styles.summary}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => {
                        if (trimmedQuery) return;
                        setOpenGroups((prev) => ({ ...prev, [group.id]: !prev[group.id] }));
                      }}
                    >
                      <span className={styles.groupTitle}>{group.title}</span>
                      <ChevronDownIcon className={styles.chevron} />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={styles.panel}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.panelInner}>
                      <dl className={styles.specList}>
                        {group.entries.map((entry) => (
                          <div
                            key={entry.id}
                            id={entry.id}
                            className={`${styles.specRow} ${
                              highlightedSpecId === entry.id ? styles.specRowFocused : ''
                            }`}
                          >
                            <dt className={styles.specName}>
                              <HighlightedText text={entry.name} query={query} />
                            </dt>
                            <dd className={styles.specValue}>
                              <HighlightedText text={entry.value} query={query} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
