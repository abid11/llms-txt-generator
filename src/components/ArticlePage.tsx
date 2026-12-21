import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Link2 } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogPosts';
import { RouteView } from '../lib/router';
import { BlogCoverImage } from './BlogPage';

interface ArticlePageProps {
  post: BlogPost;
  onNavigate: (route: RouteView, options?: { scrollToId?: string }) => void;
}

export function ArticlePage({ post, onNavigate }: ArticlePageProps) {
  const [linkCopied, setLinkCopied] = useState(false);

  const index = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = index > 0 ? BLOG_POSTS[index - 1] : null;
  const nextPost = index >= 0 && index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null;
  const relatedPosts = (post.relatedSlugs ?? [])
    .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const input = document.createElement('input');
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <article className="bg-white">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-24 sm:pb-32">
        {/* Back link */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'blog' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#0B0F19] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All articles</span>
          </button>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0B0F19] bg-[#FAFAFB] border border-[#E5E7EB] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>

        {/* Article Header */}
        <header className="max-w-[740px] mx-auto animate-fade-up">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-medium text-[#1D4ED8]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {post.author}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B0F19] text-balance">
            {post.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#475569]">{post.excerpt}</p>
        </header>

        {/* Cover Image */}
        <figure className="mt-12 mb-14 animate-fade-up-delay-1">
          <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F1F5F9]">
            <BlogCoverImage post={post} />
          </div>
        </figure>

        {/* Reading Body */}
        <div className="max-w-[68ch] mx-auto space-y-6 text-[16px] leading-[1.78] text-[#334155]">
          {post.blocks.map((block, i) => {
            switch (block.type) {
              case 'paragraph':
                return <p key={i}>{block.text}</p>;
              case 'rich_paragraph':
                return (
                  <p key={i}>
                    {block.parts.map((part, pIdx) => {
                      if (typeof part === 'string') {
                        return <span key={pIdx}>{part}</span>;
                      }
                      if (part.to === 'tool') {
                        return (
                          <button
                            key={pIdx}
                            type="button"
                            onClick={() =>
                              onNavigate({ page: 'home' }, { scrollToId: 'generator-workspace' })
                            }
                            className="text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 decoration-[#93C5FD] hover:decoration-[#1D4ED8] font-medium transition-colors cursor-pointer"
                          >
                            {part.label}
                          </button>
                        );
                      }
                      const slug = part.to.slug;
                      return (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => onNavigate({ page: 'article', slug })}
                          className="text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 decoration-[#93C5FD] hover:decoration-[#1D4ED8] font-medium transition-colors cursor-pointer"
                        >
                          {part.label}
                        </button>
                      );
                    })}
                  </p>
                );
              case 'heading':
                return (
                  <h2
                    key={i}
                    className="pt-6 font-display text-2xl font-bold tracking-tight leading-snug text-[#0B0F19] text-balance"
                  >
                    {block.text}
                  </h2>
                );
              case 'subheading':
                return (
                  <h3
                    key={i}
                    className="pt-3 font-display text-lg font-semibold text-[#0B0F19] tracking-tight"
                  >
                    {block.text}
                  </h3>
                );
              case 'list':
                return (
                  <ul
                    key={i}
                    className="space-y-3 pl-5 list-disc marker:text-[#1D4ED8] text-[15.5px] leading-[1.7]"
                  >
                    {block.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                );
              case 'code':
                return (
                  <div key={i} className="my-8 rounded-xl overflow-hidden border border-[#1E293B] bg-[#0B0F19]">
                    <div className="px-4 py-2.5 border-b border-white/10 text-xs font-mono text-[#94A3B8]">
                      {block.label}
                    </div>
                    <pre className="p-5 overflow-x-auto text-[13px] font-mono leading-[1.68] text-[#E2E8F0] m-0 code-scroll">
                      <code>{block.code}</code>
                    </pre>
                  </div>
                );
              case 'note':
                return (
                  <aside
                    key={i}
                    className="my-8 p-6 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB]"
                  >
                    <p className="text-sm font-semibold text-[#0B0F19]">{block.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{block.text}</p>
                  </aside>
                );
            }
          })}
        </div>

        {/* Inline Generator Callout */}
        <div className="max-w-[68ch] mx-auto mt-16 p-7 sm:p-8 rounded-2xl bg-[#FAFAFB] border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B0F19] tracking-tight">
              Try it on your own domain
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Generate and validate your llms.txt file directly in the browser for free.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' }, { scrollToId: 'generator-workspace' })}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open generator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section
            aria-labelledby="related-reading-heading"
            className="max-w-[740px] mx-auto mt-16 pt-10 border-t border-[#E5E7EB]"
          >
            <h2
              id="related-reading-heading"
              className="font-display text-lg font-semibold text-[#0B0F19] mb-5"
            >
              Related reading
            </h2>
            <ul className="divide-y divide-[#E5E7EB]">
              {relatedPosts.map((related) => (
                <li key={related.slug} className="py-3.5 flex items-baseline justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'article', slug: related.slug })}
                    className="text-left text-sm font-medium text-[#0B0F19] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    {related.title}
                  </button>
                  <span className="text-xs text-[#64748B] whitespace-nowrap shrink-0">
                    {related.readTime}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Previous / Next Navigation */}
        {(prevPost || nextPost) && (
          <nav
            aria-label="Adjacent articles"
            className="max-w-[740px] mx-auto mt-16 pt-10 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              {prevPost && (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'article', slug: prevPost.slug })}
                  className="text-left group cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Previous
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-[#0B0F19] group-hover:text-[#1D4ED8] transition-colors">
                    {prevPost.title}
                  </p>
                </button>
              )}
            </div>
            <div className="sm:text-right">
              {nextPost && (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'article', slug: nextPost.slug })}
                  className="sm:text-right group cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                    Next
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-[#0B0F19] group-hover:text-[#1D4ED8] transition-colors">
                    {nextPost.title}
                  </p>
                </button>
              )}
            </div>
          </nav>
        )}
      </div>
    </article>
  );
}
