import React from 'react';
import { Link } from 'react-router-dom';
import { GameHubLogo } from '../brand/GameHubLogo';
import { EN_ZA_COPY } from '../../data/locales';
import { useConsent } from './ConsentContext';

export const Footer: React.FC = () => {
  const { openPreferences } = useConsent();

  return (
    <footer className="border-t border-[#2F4F3D] bg-[#0D1611] text-[#C5D6CB]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link to="/" aria-label="GameHub Home" className="inline-block">
              <GameHubLogo variant="horizontal" showTagline />
            </Link>
            <p className="mt-4 text-sm leading-relaxed max-w-md text-[#C5D6CB]">
              GameHub is being built in South Africa as your family&apos;s own Minecraft cloud.
              Beta is coming soon, with no payments or live hosting available yet.
            </p>
            <div className="mt-4 text-xs text-[#C5D6CB]">
              <span>Language: English (South Africa)</span>
              <span aria-hidden="true"> · </span>
              <span>Additional South African language options planned</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-[#F4F8F5]">Explore</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/how-it-works" className="hover:text-[#F4F8F5] hover:underline">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-[#F4F8F5] hover:underline">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/family-safety" className="hover:text-[#F4F8F5] hover:underline">
                  Family Safety
                </Link>
              </li>
              <li>
                <Link to="/crossplay" className="hover:text-[#F4F8F5] hover:underline">
                  Java vs. Bedrock
                </Link>
              </li>
              <li>
                <Link to="/compatibility" className="hover:text-[#F4F8F5] hover:underline">
                  Compatibility
                </Link>
              </li>
              <li>
                <Link to="/worlds" className="hover:text-[#F4F8F5] hover:underline">
                  Worlds Preview
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-[#F4F8F5]">Beta &amp; Support</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/beta" className="hover:text-[#F4F8F5] hover:underline">
                  Join the Waitlist
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#F4F8F5] hover:underline">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F4F8F5] hover:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/unsubscribe" className="hover:text-[#F4F8F5] hover:underline">
                  Unsubscribe
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#F4F8F5]">Privacy &amp; Terms</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy" className="hover:text-[#F4F8F5] hover:underline">
                  Privacy Notice (Draft)
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#F4F8F5] hover:underline">
                  Beta Terms (Draft)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="text-left hover:text-[#F4F8F5] hover:underline cursor-pointer"
                >
                  Analytics Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2F4F3D] flex flex-col gap-3 text-xs leading-relaxed text-[#C5D6CB]">
          <p className="font-medium text-[#F4F8F5]">{EN_ZA_COPY.disclaimerUppercase}</p>
          <p>
            Original GameHub brand artwork and preview copy. No third-party Minecraft Marketplace
            content or official Mojang assets are offered here.
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#2F4F3D]/60 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-relaxed text-[#8FA698]">
          <p>© 2026 JB³. All rights reserved.</p>
          <p className="tabular-nums tracking-wide">JB³ | BUILD {__APP_BUILD_REF__}</p>
        </div>
      </div>
    </footer>
  );
};
