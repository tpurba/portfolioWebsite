import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/tp-logo.svg";
import "./SiteHeader.css";

type SitePage = "home" | "about" | "projects" | "experience" | "contact";

interface SiteHeaderProps {
  activePage: SitePage;
  variant?: "page" | "hero";
}

const navigation = [
  { label: "Home", to: "/", page: "home" },
  { label: "About", to: "/about", page: "about" },
  { label: "Projects", to: "/projects", page: "projects" },
  { label: "Experience", to: "/experience", page: "experience" },
  { label: "Contact", to: "/contact", page: "contact" },
] as const;

function SiteHeader({ activePage, variant = "page" }: SiteHeaderProps) {
  return (
    <header className={`site-header site-header--${variant}`}>
      <Link className="site-brand" to="/" aria-label="Takun Purba home">
        <img src={logo} alt="" />
        <span>Takun Purba</span>
      </Link>

      <nav className="site-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            key={item.label}
            className={"page" in item && item.page === activePage ? "is-active" : undefined}
            to={item.to}
            aria-current={"page" in item && item.page === activePage ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="site-socials">
        <a href="https://github.com/tpurba" target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={17} />
        </a>
        <a
          href="https://linkedin.com/in/takun-purba"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin size={17} />
        </a>
        <a href="mailto:takun.purba@gmail.com" aria-label="Email Takun Purba">
          <Mail size={17} />
        </a>
      </div>
    </header>
  );
}

export default SiteHeader;
