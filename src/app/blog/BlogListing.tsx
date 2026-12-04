'use client';

import { useMemo, useState } from 'react';
import type { BlogCategory, GroupedBlogs } from '@/lib/blogApi';
import { capitalizeFirstLetter } from '@/lib/utils';
import { BlogCard } from './BlogCard';

export default function BlogListing({
  grouped,
  categories,
}: {
  grouped: GroupedBlogs[];
  categories: BlogCategory[];
}) {

  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogs = useMemo(() => grouped.flatMap((group) => group.blogs), [grouped]);
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    grouped.forEach((group) => counts.set(group.category.slug, group.blogs.length));
    return counts;
  }, [grouped]);

  const visibleBlogs = selectedCategory === 'all'
    ? blogs
    : blogs.filter((blog) => blog.category?.slug === selectedCategory);

  return (
    <div className="blog-listing-layout">
      <div className="blog-results" aria-live="polite">
        {visibleBlogs.length > 0 ? (
          <div className="blog-grid">
            {visibleBlogs.map((blog, index) => (
              <BlogCard key={blog._id} blog={blog} priority={index === 0} />
            ))}
          </div>
        ) : (
          <p className="blog-empty">
            {selectedCategory === 'all' ? 'No blogs published yet' : 'No posts in this category yet'}
          </p>
        )}
      </div>

      <aside className="blog-category-panel" aria-label="Blog categories">
        <h2 className="blog-category-heading">Categories</h2>
        <div className="blog-category-list">
          <button
            type="button"
            className={`blog-category-button${selectedCategory === 'all' ? ' is-active' : ''}`}
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
          >
            <span>All</span>
            <span className="blog-category-count">{blogs.length}</span>
          </button>
          {categories.map((category) => (
            <button
              key={category._id}
              type="button"
              className={`blog-category-button${selectedCategory === category.slug ? ' is-active' : ''}`}
              aria-pressed={selectedCategory === category.slug}
              onClick={() => setSelectedCategory(category.slug)}
            >
              <span>{capitalizeFirstLetter(category.name)}</span>
              <span className="blog-category-count">{categoryCounts.get(category.slug) ?? 0}</span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
