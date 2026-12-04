import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock } from 'lucide-react';
import type { Blog } from '@/lib/blogApi';
import { capitalizeFirstLetter } from '@/lib/utils';

export function BlogCard({ blog, priority = false }: { blog: Blog; priority?: boolean }) {
  return (
    <Link href={`/blog/${blog.slug}`} className="blog-card">
      <div className="blog-card-image">
        {blog.coverImage ? (
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill={true}
            sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 900px) calc(50vw - 52px), (max-width: 1024px) calc(50vw - 218px), (max-width: 1360px) calc(33.33vw - 153px), 273px"
            priority={priority}
            className="blog-card-img"
          />
        ) : (
          <div className="blog-card-img-placeholder">No cover</div>
        )}
      </div>
      <div className="blog-card-body">
        <div className="blog-card-meta">
          {blog.category?.name && (
            <span className="blog-card-category">
              {capitalizeFirstLetter(blog.category.name)}
            </span>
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
