import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import { PAGE_META, setMeta } from "./lib/seo";

const StaffAugmentation = lazy(() => import("./pages/staff-augmentation"));
const Services = lazy(() => import("./pages/Services"));
const AIDrivenEngineeringAndConsulting = lazy(() => import("./pages/AI-Driven-Engineering-&-Consulting"));
const AIExpertise = lazy(() => import("./pages/AIExpertise"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const BookADemo = lazy(() => import("./pages/BookADemo"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Prerendered HTML (scripts/prerender.mjs), shown while the first page's code
// loads so the page does not flash blank. Hydrating instead is not an option:
// a DOM snapshot has no Suspense markers, so React 18 rejects it.
let prerendered = document.getElementById("root")?.innerHTML ?? "";
const PageFallback = () =>
  prerendered ? (
    <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: prerendered }} />
  ) : (
    <div className="min-h-screen bg-background" aria-hidden="true" />
  );

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    prerendered = ""; // later navigations get the plain fallback
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    // Blog posts, case studies and the 404 page set their own tags
    const meta = PAGE_META[pathname];
    if (meta) setMeta(pathname, meta.title, meta.description);
  }, [pathname]);
  return null;
}

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/ai-driven-engineering-and-consulting" element={<AIDrivenEngineeringAndConsulting />} />
        <Route path="/services/staff-augmentation" element={<StaffAugmentation />} />
        <Route path="/ai-expertise" element={<AIExpertise />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/bookademo" element={<BookADemo />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudy />} />
        <Route path="/terms" element={<Terms />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
