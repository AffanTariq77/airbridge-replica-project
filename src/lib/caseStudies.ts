// The content lives in JSON because scripts/prerender.mjs reads the same file
// for its routes, so a new entry gets its page and sitemap line automatically.
import data from "./case-studies.json";

export type CaseStudy = (typeof data)[number];
export const CASE_STUDIES: CaseStudy[] = data;
