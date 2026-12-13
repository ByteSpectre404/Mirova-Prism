import { useId, useState } from 'react';
import { BRAND } from '../../content/brand';
import { FOOTER_COPY } from '../../content/copy';
import { FAQ_ITEMS, FAQ_TITLE } from '../../content/faq';
import { ChevronDownIcon } from '../../components/Icons/Icons';
import styles from './Faq.module.css';

interface FaqProps {
  onNavigateNotFound?: () => void;
}

export function Faq({ onNavigateNotFound }: FaqProps) {
  const headingId = useId();
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <section id="faq" className={styles.section} aria-labelledby={headingId}>
        <div className={styles.container}>
          <div className={styles.leftCol}>
            <h2 id={headingId} className="type-headline">
              {FAQ_TITLE}
            </h2>
          </div>

          <div className={styles.rightCol}>
            {FAQ_ITEMS.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              const triggerId = `${headingId}-btn-${item.id}`;
              const panelId = `${headingId}-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
                >
                  <h3 className={styles.itemHeading}>
                    <button
                      id={triggerId}
                      type="button"
                      className={styles.trigger}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className={styles.question}>{item.question}</span>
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
                      <p className={`${styles.answer} type-body`}>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div>
              <p className={styles.footerBrand}>
                {BRAND.company} {BRAND.series}
              </p>
              <p className={styles.footerNote}>{FOOTER_COPY.note}</p>
            </div>
            <p className={styles.regionNote}>{FOOTER_COPY.regionNote}</p>
          </div>

          <div className={styles.footerBottom}>
            <nav aria-label="Footer">
              <ul className={styles.footerLinks}>
                {FOOTER_COPY.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={styles.footerLink}
                      onClick={(event) => {
                        if (link.href === '/404' && onNavigateNotFound) {
                          event.preventDefault();
                          onNavigateNotFound();
                        }
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className={styles.copyright}>© 2027 {BRAND.company} Hardware Concepts</p>
          </div>
        </div>
      </footer>
    </>
  );
}
