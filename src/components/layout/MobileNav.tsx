import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { GameHubLogo } from '../brand/GameHubLogo';

interface NavLinkItem {
  to: string;
  label: string;
}

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  primaryLinks: readonly NavLinkItem[];
}

export const MobileNav: React.FC<MobileNavProps> = ({
  open,
  onClose,
  triggerRef,
  primaryLinks,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const location = useLocation();

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open, triggerRef]);

  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-black/75 backdrop-blur-xs flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className="w-full max-w-xs h-full bg-[#111C16] border-l border-[#2F4F3D] flex flex-col justify-between p-5 overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#2F4F3D]">
            <Link to="/" onClick={onClose} aria-label="GameHub Home">
              <GameHubLogo variant="horizontal" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#F4F8F5] hover:bg-[#20372A] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" className="mt-5 flex flex-col gap-1">
            {primaryLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium flex items-center transition-colors ${
                    active
                      ? 'bg-[#20372A] text-[#2DAE6D]'
                      : 'text-[#F4F8F5] hover:bg-[#17291F]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 pt-5 border-t border-[#2F4F3D] flex flex-col gap-1">
            <Link
              to="/crossplay"
              onClick={onClose}
              className="min-h-[44px] px-3 py-2 rounded-lg text-sm text-[#C5D6CB] hover:bg-[#17291F] hover:text-[#F4F8F5] flex items-center"
            >
              Java vs. Bedrock Explained
            </Link>
            <Link
              to="/faq"
              onClick={onClose}
              className="min-h-[44px] px-3 py-2 rounded-lg text-sm text-[#C5D6CB] hover:bg-[#17291F] hover:text-[#F4F8F5] flex items-center"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              onClick={onClose}
              className="min-h-[44px] px-3 py-2 rounded-lg text-sm text-[#C5D6CB] hover:bg-[#17291F] hover:text-[#F4F8F5] flex items-center"
            >
              Contact &amp; Support
            </Link>
            <Link
              to="/privacy"
              onClick={onClose}
              className="min-h-[44px] px-3 py-2 rounded-lg text-sm text-[#C5D6CB] hover:bg-[#17291F] hover:text-[#F4F8F5] flex items-center"
            >
              Privacy Notice
            </Link>
            <Link
              to="/terms"
              onClick={onClose}
              className="min-h-[44px] px-3 py-2 rounded-lg text-sm text-[#C5D6CB] hover:bg-[#17291F] hover:text-[#F4F8F5] flex items-center"
            >
              Beta Terms
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-[#2F4F3D]">
          <Link
            to="/beta"
            onClick={onClose}
            className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-base flex items-center justify-center transition-colors"
          >
            Join Beta Waitlist
          </Link>
        </div>
      </div>
    </div>
  );
};
