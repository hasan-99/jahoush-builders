import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { projects } from "./project-data";
import { assetPath } from "@/lib/site-paths";

export const metadata: Metadata = {
  title: "Projects | Jahoush Builders",
  description:
    "Browse Jahoush Builders construction projects, availability, project status, images, and detailed dossiers.",
};

export default function ProjectsPage() {
  return (
    <main className="projects-shell">
      <SiteHeader forceScrolled />

      <section className="projects-index-hero">
        <div className="projects-hero-media">
          <Image
            src={assetPath("/source-assets/optimized/eleftheria-square-led-1400.webp")}
            alt="Jahoush Builders city-scale construction project"
            width={1800}
            height={1408}
            priority
            sizes="100vw"
          />
          <div className="projects-hero-copy">
            <p className="eyebrow">Construction portfolio</p>
            <h1>Project portfolio</h1>
            <p>Built work, active availability, and detailed image dossiers from Jahoush Builders.</p>
          </div>
        </div>
        <div className="projects-index-summary">
          <p>
            Browse Jahoush Builders projects with the essentials visible first: status, location,
            project type, and a direct route to the image-led dossier.
          </p>
          <div aria-label="Project portfolio summary">
            <span><b>{projects.length}</b> Projects</span>
            <span><b>2</b> Available</span>
            <span><b>3</b> Images per dossier</span>
          </div>
          <div className="projects-hero-thumbs" aria-label="Featured project previews">
            {projects.slice(1, 4).map((project) => (
              <Link href={`/projects/${project.slug}`} prefetch={false} key={project.slug}>
                <Image src={assetPath(project.image)} alt="" width={220} height={160} sizes="220px" />
                <span>{project.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-index-grid" aria-label="Jahoush Builders projects">
        {projects.map((project, index) => (
          <Link className="project-index-card" href={`/projects/${project.slug}`} prefetch={false} key={project.slug}>
            <div className="project-index-media">
              <Image
                src={assetPath(project.image)}
                alt={`${project.name} project image`}
                width={1200}
                height={900}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <span className={`project-status-badge ${project.status.en === "Available" ? "is-available" : "is-progress"}`}>
                {project.status.en}
              </span>
            </div>
            <div className="project-index-body">
              <div>
                <p>{project.category}</p>
                <span className="project-index-location">📍 {project.location.en}</span>
                <h2>{project.name}</h2>
              </div>
              <div className="project-index-sales" aria-label={`${project.name} sales details`}>
                <span>{project.area}</span>
                <span>{project.segment}</span>
              </div>
              <strong className="project-index-price">{project.price}</strong>
              <div className="project-index-meta">
                {project.meta.map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>
              <span className="project-index-cta">View Project</span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
