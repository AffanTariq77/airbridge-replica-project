import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Expertise", path: "/ai-expertise" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Blogs", path: "/blog" },
    { name: "About Us", path: "/about-us" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">

            <img
              src="/images/airbridge-logo.svg"
              alt="AirBridge Devs Logo"
              width={170}
              height={34}
              decoding="async"
            />
            {/* <span className="text-2xl font-bold tracking-tight">
              <span className="text-foreground">AIR</span>
              <span className="text-primary">BRIDGE</span>
            </span>
            <span className="text-xs font-medium text-muted-foreground tracking-widest border-t border-muted-foreground pt-0.5">
              DEVS
            </span> */}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link whitespace-nowrap text-sm ${isActive(link.path) ? "text-primary" : ""
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild className="btn-gradient text-sm px-6 py-2.5">
              <Link to="/bookademo">BOOK A BRIEF</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="block text-2xl leading-none" aria-hidden="true">
              {mobileMenuOpen ? "×" : "☰"}
            </span>
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium ${isActive(link.path) ? "text-primary" : "text-foreground"
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <Button asChild className="btn-gradient text-sm w-full mt-2 transition-transform hover:scale-105">
                <Link to="/bookademo" onClick={() => setMobileMenuOpen(false)}>
                  BOOK A BRIEF
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
