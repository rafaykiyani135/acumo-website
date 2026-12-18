import React from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getArticles, getArticleBySlug } from '@/lib/articles';
import SectionIndex from './SectionIndex';

export async function generateStaticParams() {
  const articles = getArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

const TITLE_SUFFIX = ' | Acumo AI';

function seoTitle(title: string): string {
  const max = 70 - TITLE_SUFFIX.length;
  if (title.length <= max) return title;
  const trimmed = title.slice(0, max);
  const spaceCut = trimmed.slice(0, Math.max(trimmed.lastIndexOf(' '), 0));
  const base = spaceCut.length >= 40 ? spaceCut : trimmed;
  return base.replace(/[\s,:;–—-]+$/, '').trim();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const resolvedParams = await params;
  const article = getArticleBySlug(resolvedParams.slug);
  if (!article) return { title: 'Article Not Found' };
  const parsedDate = new Date(article.date);
  const isoDate = isNaN(parsedDate.getTime()) ? undefined : parsedDate.toISOString();
  const sharedTitle = seoTitle(article.title);
  return {
    title: sharedTitle,
    description: article.description || `Read ${article.title}`,
    keywords: article.keywords,
    alternates: {
      canonical: `/articles/${article.slug}`,
    },
    openGraph: {
      title: sharedTitle,
      description: article.description || `Read ${article.title}`,
      type: 'article',
      url: `/articles/${article.slug}`,
      publishedTime: isoDate,
      images: article.imagePath
        ? [{ url: article.imagePath, alt: article.imageAlt || article.title }]
        : [{ url: '/opengraph-image', width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: sharedTitle,
      description: article.description || `Read ${article.title}`,
      images: [article.imagePath || '/opengraph-image'],
    },
  };
}

function flattenText(children: React.ReactNode): string {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) return children.map(flattenText).join('');
  if (React.isValidElement(children) && children.props && typeof children.props === 'object' && 'children' in (children.props as Record<string, unknown>)) {
    return flattenText((children.props as { children: React.ReactNode }).children);
  }
  return '';
}

function generateId(children: React.ReactNode) {
  const text = flattenText(children);
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const resolvedParams = await params;
  const article = getArticleBySlug(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  const parsedDate = new Date(article.date);
  const isoDate = isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
  const articleUrl = `https://www.acumoai.com/articles/${article.slug}`;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description || undefined,
    image: article.imagePath
      ? `https://www.acumoai.com${article.imagePath}`
      : "https://www.acumoai.com/opengraph-image",
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      "@type": "Organization",
      "@id": "https://www.acumoai.com/#organization",
      name: "Acumo AI Engineering Team",
      url: "https://www.acumoai.com",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.acumoai.com/#organization",
      name: "Acumo AI",
      logo: {
        "@type": "ImageObject",
        url: "https://www.acumoai.com/acumo-logo2.webp",
        width: 400,
        height: 100,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    keywords: Array.isArray(article.keywords) && article.keywords.length > 0 ? article.keywords.join(", ") : undefined,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.acumoai.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: "https://www.acumoai.com/articles",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  // Build FAQPage schema from a "## FAQ" section with "### Question" subheadings
  const faqMatch = article.content.match(/^##\s+FAQ\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/m);
  const faqEntities = faqMatch
    ? faqMatch[1]
        .split(/^###\s+/m)
        .slice(1)
        .map((block) => {
          const [question, ...rest] = block.split('\n');
          const answer = rest
            .join(' ')
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/(\*\*|__|\*|_)/g, '')
            .replace(/\s+/g, ' ')
            .trim();
          return { question: question.trim(), answer };
        })
        .filter((item) => item.question && item.answer)
    : [];

  const faqSchema = faqEntities.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqEntities.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  // Extract headings for the Section Index
  const allArticles = getArticles();
  const STOP_WORDS = new Set([
    'how', 'what', 'why', 'your', 'with', 'that', 'this', 'from', 'into', 'when',
    'does', 'need', 'needs', 'more', 'about', 'than', 'them', 'they', 'their',
    'will', 'just', 'like', 'real', 'work', 'works', 'make', 'business', 'businesses',
    '2026', 'guide', 'dont', 'doesnt', 'isnt', 'really', 'free', 'actually',
  ]);
  const tokenize = (a: typeof article) => {
    const raw = `${a.title} ${(a.keywords || []).join(' ')} ${a.slug}`.toLowerCase();
    return new Set(
      raw.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP_WORDS.has(w))
    );
  };
  const currentTokens = tokenize(article);
  const relatedArticles = allArticles
    .filter((a) => a.slug !== article.slug)
    .map((candidate) => {
      const candTokens = tokenize(candidate);
      let score = 0;
      candTokens.forEach((tok) => {
        if (currentTokens.has(tok)) score += 1;
      });
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || new Date(b.candidate.date).getTime() - new Date(a.candidate.date).getTime())
    .slice(0, 3)
    .map((entry) => entry.candidate);

  // Pick the best matching AI OS module CTA based on article topic
  const topicText = `${article.title} ${article.slug} ${(article.keywords || []).join(' ')}`.toLowerCase();
  const recommendedService = (() => {
    if (/voice|call|stt|tts|telephony|receptionist|missed-calls|email-capture/.test(topicText)) {
      return {
        layer: 'Capture Layer · 2–4 Weeks',
        title: 'Voice AI & CRM Systems',
        desc: 'Want a custom AI voice agent that answers every call, qualifies leads, and books straight into HubSpot, GoHighLevel, or Salesforce?',
        href: '/services/voice-ai-crm',
        cta: 'Explore Voice AI & CRM',
        secondaryHref: '/services/websites-booking',
        secondaryLabel: 'Pair with a booking website',
      };
    }
    if (/document|pdf|invoice|purchase-order|ocr|eu-ai-act/.test(topicText)) {
      return {
        layer: 'Intake & Memory Layer · 2–4 Weeks',
        title: 'AI Document Processing',
        desc: 'Stop re-keying quotes, invoices, and purchase orders. We extract, validate, and push structured data directly into your ERP, CRM, or accounting stack.',
        href: '/services/ai-document-processing',
        cta: 'Explore AI Document Processing',
        secondaryHref: '/services/ai-automation',
        secondaryLabel: 'See workflow automations',
      };
    }
    if (/booking|quote-form|estimator|appointment|aeo|chatgpt.*local|perplexity/.test(topicText)) {
      return {
        layer: 'Front Door Layer · 2–4 Weeks',
        title: 'Websites & Booking Engine',
        desc: 'Replace slow quote forms with a sub-second Next.js site built with embedded booking, deposits, instant quoting, and AEO-ready schema.',
        href: '/services/websites-booking',
        cta: 'Explore Websites & Booking',
        secondaryHref: '/services/voice-ai-crm',
        secondaryLabel: 'Add 24/7 Voice AI',
      };
    }
    if (/mvp|opal|code-ownership|all-in-one|real-estate-platform|shutdown|vibe|cursor|lovable|bolt/.test(topicText)) {
      return {
        layer: 'Owned Core Layer · 1–8 Weeks',
        title: 'Full-Stack MVPs & Codebase Hardening',
        desc: 'Build a production-ready AI-native product you own 100% — or audit and harden an existing Cursor, Lovable, Bolt.new, or v0 prototype in 1–2 weeks.',
        href: '/services/mvp-development',
        cta: 'Explore Full-Stack MVP Build',
        secondaryHref: '/services/codebase-cleanup',
        secondaryLabel: 'Harden a vibe-coded app',
      };
    }
    return {
      layer: 'Execution Layer · 1–4 Weeks',
      title: 'Custom AI & Automations',
      desc: 'Turn disconnected tools and manual follow-ups into one code-owned AI operating layer — with audit trails, retries, and human approval queues.',
      href: '/services/ai-automation',
      cta: 'Explore Custom AI & Automations',
      secondaryHref: '/services',
      secondaryLabel: 'See all 6 AI OS modules',
    };
  })();

  const headings: { id: string; title: string; level: number }[] = [];
  const contentLines = article.content.split('\n');
  
  // Basic markdown regex to find headers
  contentLines.forEach((line) => {
    const cleanLine = line.trim();
    const match = cleanLine.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      let title = match[2].trim();
      // Remove basic markdown bold/italic formatting from title for the index
      title = title.replace(/(\*\*|__|\*|_)/g, '');
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      headings.push({ id, title, level });
    }
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
      )}
      <Link 
        href="/articles"
        className="inline-flex items-center gap-2 text-white/50 hover:text-white font-sans text-sm font-bold uppercase tracking-wider mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>

      <div className="flex flex-col lg:flex-row gap-12 relative items-start">
        {/* Main Content */}
        <article className="flex-1 w-full max-w-[800px]">
          <div className="mb-10">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-[1.1] font-normal tracking-[-0.02em]">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 font-sans text-sm font-bold uppercase tracking-wider text-white/50">
              <span className="text-[#60A5FA]">By Acumo AI Engineering</span>
              <span className="w-1 h-1 rounded-full bg-white/50" />
              <time dateTime={isoDate}>{article.date}</time>
              <span className="w-1 h-1 rounded-full bg-white/50" />
              <span>{article.readTime}</span>
            </div>
          </div>

          {article.imagePath && (
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-12 border border-white/10 bg-white/5">
              <Image
                src={article.imagePath}
                alt={article.imageAlt || article.title}
                fill
                priority
                sizes="(max-width: 800px) 100vw, 800px"
                className="object-cover"
              />
            </div>
          )}

          <div className="font-sans text-white/90 text-[17px] leading-[1.8] max-w-none
            [&_h2]:font-spartan [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-14 [&_h2]:mb-6
            [&_h3]:font-spartan [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-white [&_h3]:mt-10 [&_h3]:mb-4
            [&_p]:mb-6 [&_a]:text-[#60A5FA] hover:[&_a]:underline
            [&_strong]:font-bold [&_strong]:text-white
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-6 [&_li]:mb-2
            [&_table]:w-full [&_table]:my-10 [&_table]:text-left [&_table]:border-collapse
            [&_th]:p-4 [&_th]:border-b [&_th]:border-white/20 [&_th]:text-white [&_th]:font-bold [&_th]:bg-white/5
            [&_td]:p-4 [&_td]:border-b [&_td]:border-white/10 [&_td]:text-white/80"
          >
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                h1: () => null,
                h2: ({node, children, ...props}) => {
                  const id = generateId(children);
                  return <h2 id={id} {...props}>{children}</h2>;
                },
                h3: ({node, children, ...props}) => {
                  const id = generateId(children);
                  return <h3 id={id} {...props}>{children}</h3>;
                }
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>
          {/* Matched AI OS Module CTA */}
          <aside className="mt-14 rounded-2xl border border-brand-vibrant/30 bg-brand-vibrant/[0.06] p-7 sm:p-8">
            <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-light">
              Part of Your Custom AI Operating System · {recommendedService.layer}
            </p>
            <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl">
              {recommendedService.title}
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-[15px] leading-relaxed text-white/75">
              {recommendedService.desc}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={recommendedService.href}
                className="inline-flex items-center gap-2 rounded-full bg-brand-vibrant px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(37,99,255,0.4)] transition-all hover:bg-[#3B74FF]"
              >
                {recommendedService.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={recommendedService.secondaryHref}
                className="font-mono text-xs font-bold uppercase tracking-wider text-brand-light hover:text-white transition-colors"
              >
                {recommendedService.secondaryLabel} →
              </Link>
              <Link
                href="/#inquiry"
                className="font-mono text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white transition-colors"
              >
                Book a System Blueprint →
              </Link>
            </div>
          </aside>
        </article>

        {/* Section Index Sidebar */}
        {headings.length > 0 && (
          <aside className="hidden md:block w-[280px] shrink-0 sticky top-32">
            <SectionIndex headings={headings} />
          </aside>
        )}
      </div>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <section className="brand-section mt-24 pt-12 border-t border-white/10 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2563FF] font-bold mb-2">
                Keep Reading
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-white font-normal tracking-[-0.02em]">
                Related Articles &amp; Insights
              </h2>
            </div>
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white transition-colors"
            >
              All Articles <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/articles/${rel.slug}`}
                className="group flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-white/50 mb-3 uppercase tracking-wider">
                    <span>{rel.date}</span>
                    <span>•</span>
                    <span>{rel.readTime}</span>
                  </div>
                  <h3 className="font-sans text-lg font-semibold tracking-tight text-white group-hover:text-[#60A5FA] transition-colors line-clamp-2 mb-3">
                    {rel.title}
                  </h3>
                  {rel.description && (
                    <p className="font-sans text-sm text-white/70 line-clamp-3 leading-relaxed">
                      {rel.description}
                    </p>
                  )}
                </div>
                <div className="mt-6 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#60A5FA] group-hover:translate-x-1 transition-transform">
                  Read Article →
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
