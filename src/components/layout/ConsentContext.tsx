import React, { createContext, useCallback, useContext, useState } from 'react';
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  trackMarketingEvent,
  type AnalyticsEventName,
  type ConsentStatus,
} from '../../utils/analytics';

interface ConsentContextValue {
  consentStatus: ConsentStatus;
  preferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAnalytics: () => void;
  declineAnalytics: () => void;
  trackEvent: (
    eventName: AnalyticsEventName,
    route: string,
    metadata?: Record<string, unknown>
  ) => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>(() => getAnalyticsConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const acceptAnalytics = useCallback(() => {
    setAnalyticsConsent('granted');
    setConsentStatus('granted');
    setPreferencesOpen(false);
  }, []);

  const declineAnalytics = useCallback(() => {
    setAnalyticsConsent('denied');
    setConsentStatus('denied');
    setPreferencesOpen(false);
  }, []);

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  const trackEvent = useCallback(
    (eventName: AnalyticsEventName, route: string, metadata?: Record<string, unknown>) => {
      trackMarketingEvent(eventName, route, metadata);
    },
    []
  );

  return (
    <ConsentContext.Provider
      value={{
        consentStatus,
        preferencesOpen,
        openPreferences,
        closePreferences,
        acceptAnalytics,
        declineAnalytics,
        trackEvent,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
};

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent must be used within ConsentProvider');
  }
  return ctx;
}
