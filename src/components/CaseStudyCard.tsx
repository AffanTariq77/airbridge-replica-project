import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/caseStudies";

const CaseStudyCard = ({ study }: { study: CaseStudy }) => (
  <Link
    to={`/case-studies/${study.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
  >
    <img
      src={study.cover.src}
      alt={study.cover.alt}
      width={study.cover.width}
      height={study.cover.height}
      loading="lazy"
      decoding="async"
      className="aspect-[16/9] w-full border-b border-border object-cover"
    />
    <div className="flex flex-1 flex-col p-6">
      <p className="text-sm text-muted-foreground">{study.industry}</p>
      <h3 className="mt-2 text-xl font-bold leading-snug transition-colors group-hover:text-primary">
        {study.title}
      </h3>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
        Read the case study
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </div>
  </Link>
);

export default CaseStudyCard;
