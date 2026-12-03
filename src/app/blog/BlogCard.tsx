import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import type { Blog } from '@/lib/blogApi';

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Link href={`/blog/${blog.slug}`} className="blog-card">
      <div className="blog-card-image">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt={blog.title} className="blog-card-img" />
        ) : (
          <div className="blog-card-img-placeholder">No cover</div>
        )}
      </div>
      <div className="blog-card-body">
        <div className="blog-card-meta">
          {blog.category?.name && (
            <span className="blog-card-category">{blog.category.name}</span>
          )}
          {blog.readTime && (
            <span className="blog-card-readtime">
              <Clock size={11} />
              {blog.readTime}
            </span>
          )}
        </div>
        <h3 className="blog-card-title">{blog.title}</h3>
        <p className="blog-card-excerpt">{blog.excerpt}</p>
        {blog.publishedAt && (
          <div className="blog-card-date">
            <Calendar size={11} />
            {new Date(blog.publishedAt).toLocaleDateString('en-IN', {
              year: 'numeric', month: 'short', day: 'numeric',
            })}
          </div>
        )}
      </div>
    </Link>
  );
}
