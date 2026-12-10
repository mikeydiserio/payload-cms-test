'use client';

import Link from 'next/link';
import { publishedDate } from '../../lib/site/published-date';
import styled from 'styled-components';
import {
  isSafeAssetUrl,
  isSafeHref,
  type AnalyticsSettings,
  type CookieConsentSettings,
  type FooterSettings,
  type GeneralSettings,
  type HeaderSettings,
  type NavigationSettings,
} from '../../lib/shared/index';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CookieConsentBanner,
} from '../ui/index';
import { SiteHeader } from './SiteHeader';
import { AnalyticsScripts } from './AnalyticsScripts';

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Container = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
`;

const PostGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 24px;
`;

export interface BlogListItem {
  id: string;
  title: string;
  slug: string;
  routePath: string;
  excerpt: string | null;
  publishedAt: string | null;
  author: { id: string; name: string };
  featuredImage: { url: string; altText: string } | null;
}

export function BlogIndexView({
  site,
  posts,
  categories,
  activeCategory,
}: {
  site: {
    general: GeneralSettings;
    navigation: NavigationSettings;
    analytics: AnalyticsSettings;
    header?: HeaderSettings;
    footer?: FooterSettings;
    cookieConsent?: CookieConsentSettings;
  };
  posts: BlogListItem[];
  categories: Array<{ id: string; name: string; slug: string }>;
  activeCategory?: string;
}) {
  return (
    <Shell>
      <AnalyticsScripts analytics={site.analytics} cookieConsent={site.cookieConsent} />
      <SiteHeader site={{
        name: site.general.siteName,
        logoUrl: site.general.logoUrl,
        navigation: site.navigation.primary,
        header: site.header,
      }} />

      <main style={{ flex: 1, padding: '44px 0 64px' }}>
        <Container>
          <h1 style={{ margin: '0 0 8px', fontSize: 34, letterSpacing: '-0.03em' }}>Blog</h1>
          <p style={{ margin: 0, color: '#71717a', fontSize: 16 }}>
            Articles, architecture notes, and releases powered by NoBS CMS.
          </p>

          {categories.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
              <Link href="/blog">
                <Badge $variant={!activeCategory ? 'default' : 'outline'}>All</Badge>
              </Link>
              {categories.map((cat) => (
                <Link key={cat.id} href={`/blog?category=${encodeURIComponent(cat.slug)}`}>
                  <Badge $variant={activeCategory === cat.slug ? 'default' : 'outline'}>
                    {cat.name}
                  </Badge>
                </Link>
              ))}
            </div>
          ) : null}

          <PostGrid>
            {posts.map((post) => {
              const postHref = isSafeHref(post.routePath) ? post.routePath : '/blog';
              const safeFeaturedImageUrl =
                post.featuredImage && isSafeAssetUrl(post.featuredImage.url)
                  ? post.featuredImage.url
                  : null;
              return (
                <Link key={post.id} href={postHref}>
                  <Card style={{ height: '100%', overflow: 'hidden' }}>
                    {safeFeaturedImageUrl ? (
                      <img
                        src={safeFeaturedImageUrl}
                        alt={post.featuredImage?.altText || post.title}
                        style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }}
                      />
                    ) : null}
                    <CardHeader>
                      <CardTitle>{post.title}</CardTitle>
                      <CardDescription>
                        {post.author.name}
                        {post.publishedAt
                          ? ` • ${publishedDate.format(new Date(post.publishedAt))}`
                          : ''}
                      </CardDescription>
                    </CardHeader>
                    {post.excerpt ? (
                      <CardContent>
                        <p style={{ margin: 0, fontSize: 13, color: '#52525b', lineHeight: 1.6 }}>
                          {post.excerpt}
                        </p>
                      </CardContent>
                    ) : null}
                  </Card>
                </Link>
              );
            })}
          </PostGrid>

          {posts.length === 0 ? (
            <p style={{ marginTop: 32, color: '#71717a' }}>No published blog posts yet.</p>
          ) : null}
        </Container>
      </main>
      <CookieConsentBanner config={site.cookieConsent} />
    </Shell>
  );
}
