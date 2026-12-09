import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MAIN_NAV_ITEMS, PRODUCT_CATEGORIES, SITE_CONFIG } from '../../data/siteConfig';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  currentPath?: string;
}

export default function MobileDrawer({
  isOpen,
  onClose,
  returnFocusRef,
  currentPath = '/',
}: MobileDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button safely after dialog opens
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <>
      <div
        className="ga-drawer-backdrop"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        id="ga-mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi utama"
        className="ga-drawer"
      >
        <div className="ga-drawer__header">
          <div className="ga-brand">
            <span className="ga-brand__text">
              <span className="ga-brand__name">{SITE_CONFIG.brandName}</span>
              <span className="ga-brand__tagline">{SITE_CONFIG.hqLabel}</span>
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="ga-icon-btn"
            aria-label="Tutup menu navigasi"
            onClick={onClose}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="ga-drawer__body" aria-label="Navigasi seluler">
          <ul className="ga-drawer__nav-list">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? currentPath === '/'
                  : !item.href.includes('#') && currentPath.startsWith(item.href);

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="ga-drawer__link"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ga-drawer__group">
            <div className="ga-drawer__group-title">8 Kategori Material</div>
            <ul className="ga-drawer__subgrid">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <a
                    href={category.navHref}
                    className="ga-drawer__sublink"
                    onClick={onClose}
                  >
                    {category.isLiveRoute ? category.name : `${category.name} (Konsultasi)`}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="ga-drawer__footer">
          <a
            href="/#konsultasi-whatsapp"
            className="ga-btn ga-btn--primary ga-btn--full"
            onClick={onClose}
          >
            Minta Penawaran Material
          </a>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ga-btn ga-btn--whatsapp ga-btn--full"
          >
            WhatsApp {SITE_CONFIG.whatsappDisplay}
          </a>
        </div>
      </div>
    </>,
    document.body
  );
}
