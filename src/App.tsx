/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { testConnection } from './lib/firebase';
import { ErrorBoundary } from './components/layout/ErrorBoundary';
import { ConsentProvider } from './components/layout/ConsentContext';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { FamilySafetyPage } from './pages/FamilySafetyPage';
import { CrossPlayPage } from './pages/CrossPlayPage';
import { CompatibilityPage } from './pages/CompatibilityPage';
import { WorldsPage } from './pages/WorldsPage';
import { FaqPage } from './pages/FaqPage';
import { BetaSignupPage } from './pages/BetaSignupPage';
import { BetaCheckEmailPage } from './pages/BetaCheckEmailPage';
import { BetaVerifiedPage } from './pages/BetaVerifiedPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { ContactPage } from './pages/ContactPage';
import { UnsubscribePage } from './pages/UnsubscribePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  useEffect(() => {
    void testConnection();
  }, []);

  return (
    <ErrorBoundary>
      <ConsentProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/family-safety" element={<FamilySafetyPage />} />
            <Route path="/crossplay" element={<CrossPlayPage />} />
            <Route path="/compatibility" element={<CompatibilityPage />} />
            <Route path="/worlds" element={<WorldsPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/beta" element={<BetaSignupPage />} />
            <Route path="/beta/check-email" element={<BetaCheckEmailPage />} />
            <Route path="/beta/verified" element={<BetaVerifiedPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/unsubscribe" element={<UnsubscribePage />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </ConsentProvider>
    </ErrorBoundary>
  );
}
