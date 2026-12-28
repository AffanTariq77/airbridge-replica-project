import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import WorkflowDiagram from "@/components/WorkflowDiagram";
import CaseStudyCard from "@/components/CaseStudyCard";
import NotFound from "./NotFound";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { setMeta } from "@/lib/seo";

const SITE = "https://airbridgedevs.com";

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  useEffect(() => {
    if (study) setMeta(`/case-studies/${study.slug}`, study.metaTitle, study.description);
  }, [study]);

  if (!study) return <NotFound />;

  const url = `${SITE}/case-studies/${study.slug}`;
  const org = { "@type": "Organization", name: "AirBridge Devs", url: `${SITE}/` };
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: study.title,
      description: study.description,
      image: `${SITE}${study.cover.src}`,
      mainEntityOfPage: url,
      author: org,
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Case Studies", item: `${SITE}/case-studies` },
        { "@type": "ListItem", position: 2, name: study.name, item: url },
      ],
    },
  ];

  // AI pages draw the workflow in full, so their simplified cover stays on the cards
  const isWorkflow = study.flow.length > 0;
  const images = isWorkflow ? study.images : [study.cover, ...study.images];
  const more = CASE_STUDIES.filter((item) => item.kind === study.kind && item !== study).slice(0, 3);

  return (
    <div className="min-h-screen bg-[hsl(var(--brand-lavender-dark))]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header />

      <article className="border-b border-border bg-white">
        <div className="container mx-auto px-6 py-10 lg:py-16">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <Link to="/case-studies" className="text-primary hover:underline">
                Case Studies
              </Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{study.name}</span>
            </nav>

            <p className="mt-8 text-muted-foreground">{study.industry}</p>
            <h1 className="mt-2 max-w-4xl text-3xl font-bold leading-tight sm:text-[44px]">
              {study.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground/80">{study.summary}</p>
            {study.site && (
              <a
                href={study.site}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                Visit {new URL(study.site).hostname.replace(/^www\./, "")}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <dl className="mt-10 grid gap-6 border-y border-border py-8 sm:grid-cols-3">
              {study.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-muted-foreground">{stat.label}</dt>
                  <dd className="text-3xl font-bold text-primary lg:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
            {study.statsNote && <p className="mt-3 text-sm text-muted-foreground">{study.statsNote}</p>}

            {isWorkflow && (
              <section className="mt-14">
                <h2 className="mb-6 text-2xl font-bold sm:text-3xl">How it works</h2>
                <WorkflowDiagram lanes={study.flow} />
                <h2 className="mt-14 text-2xl font-bold sm:text-3xl">The workflow we built</h2>
              </section>
            )}

            <div className={`space-y-8 ${isWorkflow ? "mt-6" : "mt-10"}`}>
              {images.map((image, index) => (
                <figure key={image.src}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-auto w-full rounded-2xl border border-border"
                  />
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {image.caption}
                    {isWorkflow && (
                      <a
                        href={image.src}
                        target="_blank"
                        rel="noopener"
                        aria-label={`Open full size: ${image.caption}`}
                        className="ml-2 font-semibold text-primary hover:underline"
                      >
                        Open full size
                      </a>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>

            <section className="mt-14">
              <h2 className="text-2xl font-bold sm:text-3xl">The problem</h2>
              <div className="mt-4 max-w-3xl space-y-4 text-lg leading-relaxed text-foreground/80">
                {study.problem.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>

            <section className="mt-14">
              <h2 className="text-2xl font-bold sm:text-3xl">What we built</h2>
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {study.built.map((part) => (
                  <div key={part.title} className="grid gap-2 py-6 md:grid-cols-[260px_minmax(0,1fr)] md:gap-10">
                    <dt className="text-lg font-bold">{part.title}</dt>
                    <dd className="text-lg leading-relaxed text-foreground/80">{part.text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-14">
              <h2 className="text-2xl font-bold sm:text-3xl">
                {isWorkflow ? "Where this works well" : "What makes it work"}
              </h2>
              <div className="mt-6 grid gap-8 md:grid-cols-3">
                {study.highlights.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-foreground/80">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-14">
              <h2 className="text-2xl font-bold sm:text-3xl">The outcome</h2>
              <div className="mt-4 max-w-3xl space-y-4 text-lg leading-relaxed text-foreground/80">
                {study.outcome.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="mb-8 text-2xl font-bold sm:text-3xl">More case studies</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {more.map((item) => (
              <CaseStudyCard key={item.slug} study={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a similar project?"
        description="Tell us what you want to build or automate. We will reply with questions and a suggested next step."
        buttonText="Book a call"
        buttonLink="/bookademo"
      />

      <Footer />
    </div>
  );
};

export default CaseStudy;
