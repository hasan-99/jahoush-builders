import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "../blog-data";
import { assetPath } from "@/lib/site-paths";

type BlogArticleProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Article not found | Jahoush Builders",
    };
  }

  return {
    title: `${post.title} | Jahoush Builders`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }: BlogArticleProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: assetPath(post.image),
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "Jahoush Builders",
    },
    publisher: {
      "@type": "Organization",
      name: "Jahoush Builders",
    },
  };

  return (
    <main className="article-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <SiteHeader forceScrolled />

      <article className="article-layout">
        <div className="article-hero-copy">
          <div className="blog-card-meta">
            <span>{post.category}</span>
            <span>{post.readTime}</span>
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <time dateTime={post.date}>
            {new Intl.DateTimeFormat("en", {
              month: "long",
              day: "numeric",
              year: "numeric",
            }).format(new Date(post.date))}
          </time>
        </div>
        <div className="article-hero-media">
          <Image src={assetPath(post.image)} alt="" width={1400} height={900} priority sizes="(max-width: 900px) 100vw, 52vw" />
        </div>
        <div className="article-body">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <Link className="article-back-link" href="/blog" prefetch={false}>
            Back to all blogs
          </Link>
        </div>
      </article>
    </main>
  );
}
