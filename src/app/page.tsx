import type { Metadata } from "next";
import { aboutCopy, clients, directors, testimonials, valuePillars } from "@/content/company";
import { media } from "@/content/media";
import { categoryLabel, getProject, statusLabel } from "@/content/projects";
import { services, workflow } from "@/content/services";
import { company, contact, stats } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { HomeIntro } from "@/components/home/HomeIntro";
import { FilmHero, type FilmScene } from "@/components/home/FilmHero";
import { Manifesto } from "@/components/home/Manifesto";
import { Principles } from "@/components/home/Principles";
import { ProjectsRail, type RailProject } from "@/components/home/ProjectsRail";
import { ServicesIndex } from "@/components/home/ServicesIndex";
import { Leadership } from "@/components/home/Leadership";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { VisitBand } from "@/components/home/VisitBand";
import { TestimonialsGrid } from "@/components/home/TestimonialsGrid";
import { ScrollProgress } from "@/components/home/ScrollProgress";
import { VelocityBand } from "@/components/home/VelocityBand";
import { ProcessStack } from "@/components/home/ProcessStack";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Structural Engineering Consultants in Goa, India",
    description: company.description,
    path: "/",
  }),
  title: { absolute: `${company.name} | Structural Engineering Consultants in Goa, India` },
};

const img = (src: string, alt: string) => {
  const { src: s, alt: a } = media(src, alt);
  return { src: s, alt: a };
};

// The opening film. Built from the sharpest photographs on file; swap these
// for frames of clean drone/site footage when it is available.
const scenes: FilmScene[] = [
  { image: img("/media/services/structural-design-lattice-roof.jpg", "Steel lattice roof frame rising against the sky"), line: "" },
  { image: img("/media/services/fabrication-drawings-steel-roof.jpg", "Steel roof rafters under erection"), line: "Every structure stands on a decision." },
  { image: img("/media/team/formscape-global-site-team.jpg", "Formscape Global engineers reviewing drawings on site"), line: "We make it on paper. We prove it on site." },
  { image: img("/media/methodology/residential-villa-completed.jpg", "A completed residential villa in Goa"), line: "Engineered to stand for generations." },
];

const railSlugs = [
  "latambarcem-breweries-bicholim",
  "exhaust-stack-tower-visakhapatnam",
  "villa-at-siolim",
  "kia-showroom-verna",
  "structural-roof-mvr",
  "serraulim-villa",
  "goa-sintered-products-verna",
  "industrial-shed-corlim-idc",
];

const railProjects: RailProject[] = railSlugs.map((slug) => {
  const p = getProject(slug);
  if (!p) throw new Error(`Unknown home project ${slug}`);
  return {
    slug: p.slug,
    name: p.name,
    meta: [categoryLabel[p.categories[0]], p.location].filter(Boolean).join(" · "),
    status: p.status ? statusLabel[p.status] : undefined,
    image: { src: p.images[0].src, alt: p.images[0].alt },
  };
});

const principleImages = [
  img("/media/methodology/steel-frame-erection.jpg", "Steel portal frames during erection"),
  img("/media/methodology/industrial-building-under-construction.jpg", "Multi-storey industrial building under construction"),
  img("/media/methodology/industrial-building-facade.jpg", "Completed industrial building with a glazed facade"),
];

const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0];

/**
 * The home page as a short film: the opening is scrubbed like footage, then
 * the page settles into calm, photo-led chapters — statement, principles,
 * selected work, capabilities, people, clients and an invitation to visit.
 */
export default function HomePage() {
  const projectStat = stats.find((s) => s.label.toLowerCase().includes("projects"));

  return (
    <>
      <HomeIntro />
      <ScrollProgress />
      <FilmHero title="Rethinking structural engineering." scenes={scenes} />

      <Manifesto
        eyebrow="Who we are"
        statement="We are structural engineers from Goa who go beyond the expected — turning architectural vision into safe, efficient and lasting structures across India."
        stats={stats}
      />

      <Principles
        title="Built on three principles."
        items={valuePillars.map((p, i) => ({ title: p.title, text: p.text, image: principleImages[i] }))}
      />

      <VelocityBand
        top={["Concrete", "Steel", "Composite", "Foundations"]}
        bottom={["Design", "Proof checking", "Drawings", "Value engineering"]}
      />

      <ProjectsRail items={railProjects} total={String(projectStat?.value ?? railProjects.length)} />

      <ServicesIndex
        items={services.map((s) => ({
          id: s.id,
          title: s.title,
          summary: s.summary,
          href: s.href,
          image: s.image ? { src: s.image.src, alt: s.image.alt } : undefined,
        }))}
      />

      <ProcessStack steps={workflow} />

      <Leadership
        image={img("/media/about/directors-at-office.jpg", "Lahira Salkar Fatania and Nayan Jivan Fatania at the Formscape Global office")}
        intro={aboutCopy.philosophy}
        directors={directors.map((d) => ({ name: d.name, role: d.role, line: firstSentence(d.biography[0]) }))}
      />

      <TestimonialsGrid items={testimonials} />

      <ClientMarquee
        logos={clients.map((l) => ({ name: l.name, src: l.image.src, alt: l.image.alt, width: l.image.width, height: l.image.height }))}
      />

      <VisitBand
        image={img("/media/projects/structural-roof-mvr-bambolim-1.jpg", "Steel roof structure at MVR, Bambolim")}
        address={contact.address}
        mapLink={contact.mapLink}
        phoneDisplay={contact.phoneDisplay}
        phoneHref={contact.phoneHref}
      />
    </>
  );
}
