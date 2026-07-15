import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { blogPosts } from "./blog-data";
import { assetPath } from "@/lib/site-paths";

export const metadata: Metadata = {
  title: "Construction Blog | Jahoush Builders",
  description:
    "Construction, development, materials, buyer guidance, and Cyprus property insights from Jahoush Builders.",
};

export default function BlogPage() {
  return (
    <main className="blog-shell">
      <SiteHeader forceScrolled />

      <section className="blog-hero">
        <p className="eyebrow">Construction journal</p>
        <h1>Practical insight for building, buying, and developing in Cyprus.</h1>
        <p>
          Articles written around the decisions clients ask about most: delivery control, energy direction,
          materials, residential development, and off-plan buying clarity.
        </p>
      </section>

      <section className="blog-grid" aria-label="Blog articles">
        {blogPosts.map((post, index) => (
          <Link className="blog-card" href={`/blog/${post.slug}`} prefetch={false} key={post.slug}>
            <div className="blog-card-media">
              <Image
                src={assetPath(post.image)}
                alt=""
                width={900}
                height={650}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 900px) 100vw, 33vw"
              />
            </div>
            <div className="blog-card-body">
              <div className="blog-card-meta">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <b>Read article</b>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
