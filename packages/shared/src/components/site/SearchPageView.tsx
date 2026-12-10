'use client';

import Link from 'next/link';
import styled from 'styled-components';
import type { ContentType, SearchResponse } from '../../lib/shared/index';
import {
  CookieConsentBanner,
  NobsThemeProvider,
  SiteSearchForm,
  SiteSearchResults,
} from '../ui/index';
import type { SiteLayoutData } from '../../lib/payload/site';
import { AnalyticsScripts } from './AnalyticsScripts';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './SiteHeader';

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.foreground};
`;

const Container = styled.div`
  width: 100%;
  max-width: 56rem;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const Main = styled.main`
  flex: 1;
  padding: 2.75rem 0 4rem;
`;

const PageHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.foreground};
`;

export interface SearchPageViewProps {
  site: SiteLayoutData | null;
  query: string;
  activeType?: ContentType;
  response: SearchResponse | null;
  error?: string | null;
}

export function SearchPageView({
  site,
  query,
  activeType,
  response,
  error,
}: SearchPageViewProps) {
  const siteName = site?.general.siteName ?? 'NoBS CMS';

  return (
    <NobsThemeProvider
      overrides={
        site?.theme && {
          primary: site.theme.primaryColor,
          accent: site.theme.accentColor,
        }
      }
    >
      <Shell>
        {site ? (
          <AnalyticsScripts analytics={site.analytics} cookieConsent={site.cookieConsent} />
        ) : null}

        <SiteHeader
          site={{
            name: siteName,
            logoUrl: site?.general.logoUrl,
            navigation: site?.navigation.primary ?? [],
            header: site?.header,
          }}
        />

        <Main>
          <Container>
            <PageHeader>
              <PageTitle>Search</PageTitle>
              <SiteSearchForm initialQuery={query} contentType={activeType} />
            </PageHeader>
            <SiteSearchResults
              query={query}
              response={response}
              activeType={activeType}
              error={error}
              linkComponent={Link}
            />
          </Container>
        </Main>

        <SiteFooter
          site={{
            name: siteName,
            logoUrl: site?.general.logoUrl,
            footerLinks: site?.navigation.footer ?? [],
            footer: site?.footer,
            cookieConsent: site?.cookieConsent,
          }}
        />

        <CookieConsentBanner config={site?.cookieConsent} />
      </Shell>
    </NobsThemeProvider>
  );
}
