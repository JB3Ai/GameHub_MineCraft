import React, { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { GameHubLogo } from '../brand/GameHubLogo';
import { MobileNav } from './MobileNav';

const PRIMARY_NAV_LINKS = [
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/features', label: 'Features' },
  { to: '/family-safety', label: 'Family Safety' },
  { to: '/compatibility', label: 'Compatibility' },
  { to: '/worlds', label: 'Worlds' },
] as const;

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  return (
    <>
      <header className="w-full border-b border-[#2F4F3D] bg-[#111C16]">
        <div className="mx-auto max-w-[1200px] min-h-[76px] px-4 sm:px-5 md:px-8 lg:px-10 flex items-center justify-between gap-8">
          <Link
            to="/"
            aria-label="GameHub South Africa Home"
            className="inline-flex items-center min-h-[44px] whitespace-nowrap shrink-0"
          >
            <GameHubLogo variant="horizontal" />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'text-[#F4F8F5] border-[#2DAE6D]'
                      : 'text-[#C5D6CB] border-transparent hover:text-[#F4F8F5] hover:border-[#2DAE6D]/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/beta"
              className="hidden lg:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Join Beta Waitlist
            </Link>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#2F4F3D] bg-[#20372A] text-[#F4F8F5] hover:bg-[#274434] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        triggerRef={menuTriggerRef}
        primaryLinks={PRIMARY_NAV_LINKS}
      />
    </>
  );
};
