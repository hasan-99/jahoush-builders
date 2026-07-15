import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { notFound } from "next/navigation";
import { getProject, projects } from "../project-data";
import { assetPath } from "@/lib/site-paths";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project not found | Jahoush Builders",
    };
  }

  return {
    title: `${project.name} | Jahoush Builders`,
    description: project.excerpt.en,
    openGraph: {
      title: `${project.name} | Jahoush Builders`,
      description: project.excerpt.en,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "Project",
    name: project.name,
    description: project.excerpt.en,
    image: project.gallery.map((image) => assetPath(image)),
    location: project.location.en,
    brand: {
      "@type": "Organization",
      name: "Jahoush Builders",
    },
  };

  return (
    <main className="project-detail-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }} />
      <SiteHeader forceScrolled />

      <article>
        <section className="project-detail-hero">
          <div className="project-detail-media">
            <Image
              src={assetPath(project.image)}
              alt={`${project.name} project hero`}
              width={1600}
              height={1200}
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="project-detail-copy">
            <div>
              <div className="blog-card-meta">
                <span>{project.category}</span>
                <span>{project.status.en}</span>
                <span>{project.price}</span>
              </div>
              <h1>{project.name}</h1>
              <p>{project.excerpt.en}</p>
            </div>
            <div className="project-quick-specs" aria-label={`${project.name} quick facts`}>
              {project.specs.slice(0, 3).map((spec) => (
                <div key={spec.label}>
                  <span>{spec.label}</span>
                  <b>{spec.value}</b>
                </div>
              ))}
            </div>
            <div className="project-detail-actions">
              <a href="mailto:info@jahoushbuilders.com">Request Full Information</a>
              <Link href="/projects" prefetch={false}>Back to Projects</Link>
            </div>
          </div>
        </section>

        <section className="project-detail-overview">
          <div className="project-detail-description">
            <p className="eyebrow">Project dossier</p>
            <h2>Clear details without hiding the project media.</h2>
            <p>{project.description}</p>
          </div>
          <div className="project-spec-grid" aria-label={`${project.name} specifications`}>
            {project.specs.map((spec) => (
              <div key={spec.label}>
                <span>{spec.label}</span>
                <b>{spec.value}</b>
              </div>
            ))}
          </div>
        </section>

        <section className="project-gallery" aria-label={`${project.name} gallery`}>
          <div className="project-gallery-heading">
            <p className="eyebrow">Gallery</p>
            <h2>Project images</h2>
          </div>
          {project.gallery.map((image, index) => (
            <figure className={index === 0 ? "is-featured" : ""} key={image}>
              <Image
                src={assetPath(image)}
                alt={`${project.name} gallery image ${index + 1}`}
                width={index === 0 ? 1400 : 900}
                height={index === 0 ? 980 : 1200}
                loading={index === 0 ? "eager" : "lazy"}
                sizes={index === 0 ? "100vw" : "(max-width: 900px) 100vw, 50vw"}
              />
              <figcaption>{String(index + 1).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </section>

      </article>
    </main>
  );
}
