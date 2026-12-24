import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogPosts';
import { RouteView } from '../lib/router';

interface BlogImageProps {
  post: BlogPost;
  className?: string;
}

export function BlogCoverImage({ post, className = '' }: BlogImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF2F6] via-[#F8FAFC] to-[#E0E7FF] text-[#475569] p-6 text-center ${className}`}
      >
        <BookOpen className="w-6 h-6 text-[#1D4ED8] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#334155] line-clamp-2">{post.category}</span>
      </div>
    );
  }

  return (
    <img
      src={post.coverImage}
      alt={post.coverAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

interface BlogPageProps {
  onNavigate: (route: RouteView) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <div className="bg-[#FAFAFB]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-24 sm:pb-32">
        {/* Editorial Header */}
        <header className="max-w-3xl animate-fade-up">
          <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-4">Journal</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#0B0F19] text-balance">
            Field notes on llms.txt &amp; AI search visibility
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-[58ch]">
            Practical, hype-free guides on structuring websites, writing clean documentation, and
            helping modern AI assistants represent your work accurately.
          </p>
        </header>

        {/* Featured Lead Article */}
        {featured && (
          <article className="mt-16 sm:mt-20 pt-10 border-t border-[#E5E7EB] animate-fade-up-delay-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <a
                type="button"
                href={`/blog/${featured.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: featured.slug }); }}
                className="lg:col-span-7 block w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F1F5F9] cursor-pointer group focus-visible:outline-2"
              >
                <BlogCoverImage
                  post={featured}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
              </a>

              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-medium text-[#1D4ED8]">{featured.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.readTime}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-[1.18] text-[#0B0F19] text-balance">
                  <a
                    type="button"
                    href={`/blog/${featured.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: featured.slug }); }}
                    className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    {featured.title}
                  </a>
                </h2>

                <p className="text-[15px] leading-relaxed text-[#475569]">{featured.excerpt}</p>

                <div className="pt-2">
                  <a
                    type="button"
                    href={`/blog/${featured.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: featured.slug }); }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#0B0F19] hover:text-[#1D4ED8] transition-colors group cursor-pointer"
                  >
                    <span>Read article</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Remaining Articles */}
        <section aria-labelledby="more-articles-heading" className="mt-20 pt-12 border-t border-[#E5E7EB]">
          <h2 id="more-articles-heading" className="font-display text-xl font-semibold text-[#0B0F19] mb-10">
            All guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {rest.map((post) => (
              <article key={post.slug} className="flex flex-col h-full group">
                <a
                  type="button"
                  href={`/blog/${post.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: post.slug }); }}
                  className="block w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F1F5F9] cursor-pointer"
                >
                  <BlogCoverImage
                    post={post}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </a>

                <div className="mt-5 flex items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-medium text-[#1D4ED8]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-[#0B0F19] tracking-tight">
                  <a
                    type="button"
                    href={`/blog/${post.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: post.slug }); }}
                    className="text-left group-hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    {post.title}
                  </a>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569] flex-1">{post.excerpt}</p>

                <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#64748B]">
                  <span>{post.publishedDate}</span>
                  <a
                    type="button"
                    href={`/blog/${post.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: post.slug }); }}
                    className="font-medium text-[#0B0F19] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    Read
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Clean CTA strip */}
        <section className="mt-24 pt-12 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0F19] tracking-tight">
              Ready to create your own llms.txt?
            </h2>
            <p className="mt-2 text-[15px] text-[#475569]">
              Build, validate, and download a clean Markdown guide for your domain in under two
              minutes — no account needed.
            </p>
          </div>
          <a
            type="button"
            onClick={() => onNavigate({ page: 'home' }, )}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0B0F19] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open the generator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}

interface HomeBlogStripProps {
  onNavigate: (route: RouteView) => void;
}

export function HomeBlogStrip({ onNavigate }: HomeBlogStripProps) {
  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      aria-labelledby="home-journal-heading"
      className="py-24 sm:py-28 border-t border-[#E5E7EB] bg-[#FAFAFB]"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-2">From the journal</p>
            <h2
              id="home-journal-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B0F19] tracking-tight text-balance"
            >
              Guides on AI search visibility
            </h2>
          </div>

          <a
            type="button"
            onClick={() => onNavigate({ page: 'blog' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B0F19] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>View all articles</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {previewPosts.map((post) => (
            <article key={post.slug} className="flex flex-col h-full group">
              <a
                type="button"
                href={`/blog/${post.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: post.slug }); }}
                className="block w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#F1F5F9] cursor-pointer"
              >
                <BlogCoverImage
                  post={post}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </a>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#64748B]">
                <span className="font-medium text-[#1D4ED8]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#0B0F19] tracking-tight">
                <a
                  type="button"
                  href={`/blog/${post.slug}`} onClick={(e) => { e.preventDefault(); onNavigate({ page: 'article', slug: post.slug }); }}
                  className="text-left group-hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  {post.title}
                </a>
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
