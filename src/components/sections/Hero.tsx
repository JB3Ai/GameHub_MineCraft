import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Globe, Sparkles } from 'lucide-react';
import { EN_ZA_COPY } from '../../data/locales';
import { useConsent } from '../layout/ConsentContext';

export const Hero: React.FC = () => {
  const { trackEvent } = useConsent();

  return (
    <section className="relative overflow-hidden bg-[#111C16] border-b border-[#2F4F3D]">
      {/* Subtle ambient voxel valley landscape layer for adventure depth with strong text scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/gamehub/hero-valley.webp"
          alt=""
          width={530}
          height={255}
          className="h-full w-full object-cover object-right opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111C16] via-[#111C16]/95 to-[#111C16]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111C16] via-transparent to-[#111C16]/60" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[52fr_48fr] lg:gap-10 lg:items-center">
          <div className="contents lg:flex lg:flex-col lg:gap-5 lg:col-start-1 lg:row-start-1">
            <p className="order-1 lg:order-none text-xs sm:text-sm font-semibold tracking-wide text-[#E7BD70]">
              {EN_ZA_COPY.heroEyebrow}
            </p>

            <div className="order-2 lg:order-none space-y-3.5">
              <h1 className="text-[34px] leading-[1.1] sm:text-[42px] lg:text-[54px] font-extrabold tracking-tight text-[#F4F8F5] text-balance">
                {EN_ZA_COPY.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#C5D6CB] max-w-[58ch]">
                {EN_ZA_COPY.heroSubcopy}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#C5D6CB] max-w-[58ch]">
                {EN_ZA_COPY.heroSubcopySecondary}
              </p>
              <p className="text-sm font-medium text-[#E9F1EB]">
                {EN_ZA_COPY.tagline}
              </p>
            </div>

            <div className="order-3 lg:order-none flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                to="/beta"
                onClick={() => trackEvent('hero_cta_click', '/', { target: 'beta' })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-base whitespace-nowrap transition-colors"
              >
                <span>{EN_ZA_COPY.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/how-it-works"
                onClick={() => trackEvent('hero_cta_click', '/', { target: 'how_it_works' })}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg border border-[#2F4F3D] bg-[#20372A]/95 hover:bg-[#284434] text-[#F4F8F5] font-semibold text-base whitespace-nowrap transition-colors"
              >
                {EN_ZA_COPY.heroSecondaryCta}
              </Link>
            </div>

            <ul className="order-5 lg:order-none pt-3.5 border-t border-[#2F4F3D] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm text-[#C5D6CB]">
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#2DAE6D] shrink-0" aria-hidden="true" />
                <span>Built in South Africa</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2DAE6D] shrink-0" aria-hidden="true" />
                <span>Private family worlds</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E7BD70] shrink-0" aria-hidden="true" />
                <span>Simple parent controls</span>
              </li>
            </ul>
          </div>

          <div className="order-4 lg:order-none lg:col-start-2 lg:row-start-1">
            <div className="rounded-2xl overflow-hidden border border-[#2F4F3D] bg-[#20372A] shadow-2xl">
              <div className="relative aspect-[488/312] w-full bg-[#17291F]">
                <img
                  src="/assets/gamehub/hero-family.webp"
                  alt="Illustrated South African family smiling together in a blocky Minecraft-inspired forest landscape"
                  width={488}
                  height={312}
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#17291F]/90 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="px-4 py-3 bg-[#17291F] border-t border-[#2F4F3D] flex flex-wrap items-center justify-between gap-2 text-xs text-[#C5D6CB]">
                <span className="font-medium text-[#E7BD70]">Beta Coming Soon</span>
                <span>{EN_ZA_COPY.heroAvailabilityNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
