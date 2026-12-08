import React, { useEffect } from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { useConsent } from '../components/layout/ConsentContext';
import { Hero } from '../components/sections/Hero';
import { FeaturePillars } from '../components/sections/FeaturePillars';
import { HowItWorks } from '../components/sections/HowItWorks';
import { FamilySafetyPreview } from '../components/sections/FamilySafetyPreview';
import { CrossPlayMatrix } from '../components/sections/CrossPlayMatrix';
import { WorldCatalogue } from '../components/sections/WorldCatalogue';
import { AiAndIsikoloRoadmap } from '../components/sections/AiAndIsikoloRoadmap';
import { FAQ } from '../components/sections/FAQ';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';

export const HomePage: React.FC = () => {
  const { trackEvent } = useConsent();

  useEffect(() => {
    trackEvent('landing_view', '/');
  }, [trackEvent]);

  return (
    <MarketingLayout
      title="GameHub | Private Family Minecraft Hosting for South Africa"
      description="GameHub is a South African project building private, parent-managed Minecraft worlds for families, with support for compatible Java and Bedrock players. Join the beta waitlist."
    >
      <Hero />
      <FeaturePillars />
      <HowItWorks compact />
      <FamilySafetyPreview />
      <CrossPlayMatrix compact />
      <WorldCatalogue previewLimit={4} />
      <AiAndIsikoloRoadmap />
      <FAQ />
      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
