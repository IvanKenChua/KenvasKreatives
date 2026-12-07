import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { navLinks, site } from "@/data/site";

const serviceLinks = [
  "Logo & branding",
  "Social media",
  "Print & editorial",
  "Events",
  "Merchandise",
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-kk">
        <div className="site-footer__top">
          <div>
            <Link to="/" aria-label="Kenvas Kreatives — home">
              <Logo />
            </Link>
            <p className="site-footer__tagline">
              Every idea deserves a canvas.
            </p>
            <p className="site-footer__note">
              An independent design practice for branding, print, social
              media, events, and merchandise. Based in the Philippines,
              working with clients everywhere.
            </p>
          </div>

          <div className="site-footer__columns">
            <div>
              <h2 className="site-footer__heading">Explore</h2>
              <ul className="site-footer__links">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="site-footer__heading">Services</h2>
              <ul className="site-footer__links">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <Link to="/#services">{service}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="site-footer__heading">Connect</h2>
              <ul className="site-footer__links">
                <li>
                  <a href={`mailto:${site.email}`}>
                    Email
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={site.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Threads
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={site.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Design portfolio
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} Kenvas Kreatives. All rights reserved.</p>
          <p>
            Designed &amp; built by{" "}
            <a href={site.portfolio} target="_blank" rel="noopener noreferrer">
              Ivan Ken Chua
            </a>
            .
          </p>
          <button
            type="button"
            className="site-footer__top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
