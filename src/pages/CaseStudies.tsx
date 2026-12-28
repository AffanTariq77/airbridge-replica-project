import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import CaseStudyCard from "@/components/CaseStudyCard";
import { CASE_STUDIES } from "@/lib/caseStudies";

const groups = [
  { kind: "Product build", heading: "Products we have built" },
  { kind: "AI automation", heading: "AI agents and automation" },
];

const CaseStudies = () => (
  <div className="min-h-screen bg-[hsl(var(--brand-lavender-dark))]">
    <Header />

    <PageHero
      title="Case Studies: AI Agents and Products We Have Built"
      subtitle="What each client or team needed, what we built, and what changed."
      backgroundImage="/images/bg-services.webp"
    />

    <section className="border-y border-border bg-white py-16 lg:py-20">
      <div className="container mx-auto space-y-16 px-6">
        {groups.map(({ kind, heading }) => (
          <div key={kind}>
            <h2 className="mb-8 text-3xl font-bold">{heading}</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {CASE_STUDIES.filter((study) => study.kind === kind).map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>
          </div>
        ))}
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

export default CaseStudies;
