import { getBlogsGrouped, getCategories } from '@/lib/blogApi';
import BlogListing from './BlogListing';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Blog | MJ Digital Services",
  description:
    "Insights on fintech, digital payments, APIs, and technology from the MJ Digital Services team.",
  alternates: {
    canonical: "https://www.mjdigitalservices.com/blog",
  },
  openGraph: {
    title: "Blog | MJ Digital Services",
    description:
      "Insights on fintech, digital payments, APIs, and technology from the MJ Digital Services team.",
    url: "https://www.mjdigitalservices.com/blog",
    siteName: "MJ Digital Services",
    type: "website",
    images: [
      {
        url: "https://www.mjdigitalservices.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "MJ Digital Services Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | MJ Digital Services",
    description:
      "Insights on fintech, digital payments, APIs, and technology from the MJ Digital Services team.",
    images: ["https://www.mjdigitalservices.com/og-image.png"],
  },
};

export default async function BlogPage() {
  
  const [grouped, categories] = await Promise.all([
    getBlogsGrouped().catch(() => []),
    getCategories().catch(() => []),
  ]);

  

  return (
    <>
      {/* Hero — gradient card */}
      <section className="blog-hero">
        <div className="container">
          <div className="blog-hero-card">
            <span className="blog-hero-eyebrow">
              <span className="hero-badge-dot" />
              Insights &amp; Updates
            </span>
            <h1 className="blog-hero-headline">
              MJ Digital <span>Blog</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Listing */}
      <section className="blog-listing-section">
        <div className="container">
          <BlogListing grouped={grouped} categories={categories} />
        </div>
      </section>
    </>
  );
}
