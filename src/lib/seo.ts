// Per-page head tags. index.html ships the homepage values; the app swaps them
// on every route, and scripts/prerender.mjs bakes the result into each page's
// HTML so crawlers that skip JavaScript still get the right ones.

const SITE = "https://airbridgedevs.com";

export const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "AirBridge Devs | AI Agents, LLM Cost Audits, GenAI Engineers",
    description:
      "AirBridge Devs builds AI agents, adds AI to existing websites and products, cuts LLM costs and supplies senior GenAI and full-stack engineers to startups in the US and the Gulf.",
  },
  "/services": {
    title: "AI Engineering and Staff Augmentation Services | AirBridge Devs",
    description:
      "AirBridge Devs services: AI-driven engineering and consulting, LLM integration and cost optimisation, and senior GenAI and full-stack engineers who join your team.",
  },
  "/services/ai-driven-engineering-and-consulting": {
    title: "AI-Driven Engineering and AI Strategy Consulting | AirBridge Devs",
    description:
      "We integrate AI agents and LLM systems into your operations, with a clear roadmap from strategy to production. AI engineering and consulting for startups and SMEs.",
  },
  "/services/staff-augmentation": {
    title: "Hire Senior GenAI and Full-Stack Engineers | AirBridge Devs",
    description:
      "Staff augmentation with vetted senior GenAI and full-stack engineers who integrate into your existing team and start on your critical projects fast.",
  },
  "/ai-expertise": {
    title: "AI Expertise: LLM Integrations, AI Guardrails and Automation | AirBridge Devs",
    description:
      "What AirBridge Devs builds: LLM integrations, AI guardrails, automation and secure, resilient AI systems for production.",
  },
  "/about-us": {
    title: "About AirBridge Devs | GenAI Engineering Team",
    description:
      "AirBridge Devs is a GenAI engineering studio registered in Singapore with its engineering team in Pakistan, serving startups in the US and the Gulf.",
  },
  "/contact-us": {
    title: "Contact AirBridge Devs",
    description:
      "Tell us about your AI project or hiring need. Email info@airbridgedevs.com or send a message and our team will reply.",
  },
  "/bookademo": {
    title: "Book a Call with AirBridge Devs",
    description: "Book a call with AirBridge Devs to scope an AI agent, LLM cost audit or engineering hire.",
  },
  "/blog": {
    title: "Blog: AI Agents, LLM Costs and AI Engineering | AirBridge Devs",
    description:
      "Practical articles on AI agents, LLM cost optimisation, AI for real estate, e-commerce and restaurants, and hiring GenAI engineers.",
  },
  "/case-studies": {
    title: "Case Studies: AI Agents and Products Built | AirBridge Devs",
    description:
      "See what AirBridge Devs has built: a B2B marketplace, QR payments, property monitoring, AI voice agents, multi-agent RAG and lead qualification.",
  },
  "/terms": {
    title: "Terms and Conditions | AirBridge Devs",
    description: "Terms and conditions for airbridgedevs.com, its subdomains and airbridgedevs.co.",
  },
};

const set = (selector: string, attr: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attr, value);

// Posts that are off topic for what we sell. They stay published and keep
// working; they are just kept out of search results and the sitemap, so the
// site reads as being about one thing. scripts/prerender.mjs reads the same
// file, so the list cannot drift between the app and the build.
import NOINDEX_POSTS from "./noindex-posts.json";

export const isNoindexPath = (path: string) =>
  NOINDEX_POSTS.some((slug) => path === `/blog/${slug}`);

/** Add or remove the robots tag. Called on every route, so it has to undo itself. */
export function setRobots(noindex: boolean) {
  const existing = document.head.querySelector('meta[name="robots"]');
  if (!noindex) {
    existing?.remove();
    return;
  }
  const el = existing ?? document.head.appendChild(document.createElement("meta"));
  el.setAttribute("name", "robots");
  el.setAttribute("content", "noindex, follow");
}

export function setMeta(path: string, title: string, description: string) {
  const url = `${SITE}${path}`;
  document.title = title;
  setRobots(isNoindexPath(path));
  set('meta[name="description"]', "content", description);
  set('link[rel="canonical"]', "href", url);
  set('meta[property="og:title"]', "content", title);
  set('meta[property="og:description"]', "content", description);
  set('meta[property="og:url"]', "content", url);
  set('meta[name="twitter:title"]', "content", title);
  set('meta[name="twitter:description"]', "content", description);
}
