import { useEffect, useRef, useState } from 'react';
import { BRAND } from '../../content/brand';
import { NAV_ITEMS } from '../../content/copy';
import { CloseIcon, MenuIcon } from '../Icons/Icons';
import styles from './Navbar.module.css';

interface NavbarProps {
  onNavigate?: (id: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    restoreFocusRef.current = true;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (event.key === 'Tab' && focusables && focusables.length > 0) {
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    mediaQuery.addEventListener('change', onBreakpointChange);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      mediaQuery.removeEventListener('change', onBreakpointChange);
      if (restoreFocusRef.current) {
        previousFocus?.focus();
      }
    };
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    restoreFocusRef.current = false;
    setMenuOpen(false);
    onNavigate?.(id);
  };

  return (
    <>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>

      <header className={`${styles.header} ${scrolled ? styles.headerFrosted : ''}`}>
        <div className={styles.inner}>
          <div className={styles.centerGroup}>
            <a href="#top" className={styles.brand} onClick={() => handleLinkClick('top')}>
              {BRAND.company} {BRAND.series}
            </a>

            <nav className={styles.desktopNav} aria-label="Primary">
              <ul className={styles.navList}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={styles.navLink}
                      onClick={() => handleLinkClick(item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <a
            href="#reserve"
            className={styles.reserveCta}
            onClick={() => handleLinkClick('reserve')}
          >
            Reserve
          </a>

          <div className={styles.mobileControls}>
            <button
              type="button"
              className={styles.menuButton}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-dialog"
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-dialog"
          ref={dialogRef}
          className={styles.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className={styles.drawerHeader}>
            <a href="#top" className={styles.brand} onClick={() => handleLinkClick('top')}>
              {BRAND.company} {BRAND.series}
            </a>
            <button
              type="button"
              className={styles.menuButton}
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>

          <nav className={styles.drawerNav} aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={styles.drawerLink}
                onClick={() => handleLinkClick(item.id)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reserve"
              className={styles.drawerReserve}
              onClick={() => handleLinkClick('reserve')}
            >
              Reserve
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
