import { useCallback, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import MobileDrawer from './MobileDrawer';

interface MobileNavigationProps {
  currentPath?: string;
}

export default function MobileNavigation({ currentPath = '/' }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <>
      <a
        href={SITE_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="ga-btn ga-btn--whatsapp ga-btn--sm"
        aria-label={`Konsultasi via WhatsApp ${SITE_CONFIG.whatsappDisplay}`}
      >
        WhatsApp
      </a>

      <button
        ref={triggerRef}
        type="button"
        className="ga-icon-btn"
        aria-label="Buka menu navigasi"
        aria-expanded={isOpen}
        aria-controls="ga-mobile-drawer"
        onClick={() => setIsOpen(true)}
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
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      <MobileDrawer
        isOpen={isOpen}
        onClose={handleClose}
        returnFocusRef={triggerRef}
        currentPath={currentPath}
      />
    </>
  );
}
