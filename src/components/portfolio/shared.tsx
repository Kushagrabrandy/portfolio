import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Code2,
  Layers3,
  Cloud,
  Download,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cvFile, profile, projects } from "@/lib/portfolio";
export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Experience", to: "/experience" },
  { label: "Education", to: "/education" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Kushagra Brandy home">
          KB<span>.</span>
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={pathname === item.to ? "nav-link active" : "nav-link"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild variant="outline" className="talk-button">
          <Link to="/contact">
            Let's Talk <ArrowUpRight />
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={pathname === item.to ? "nav-link active" : "nav-link"}
            >
              {item.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="logo">
              KB<span>.</span>
            </Link>
            <p className="footer-name">{profile.name}</p>
            <p className="muted">Full-Stack Web Developer & ICT Professional</p>
          </div>
          <div className="footer-links">
            {navigation.slice(1).map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
          <a className="footer-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Kushagra Brandy. All rights reserved.</span>
          <span>
            <MapPin size={13} /> Joroinen, Finland
          </span>
          <span>Built with care. Powered by curiosity.</span>
        </div>
      </div>
    </footer>
  );
}
export function PageHeading({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <p className="eyebrow">
        <span>{number} /</span> {label}
      </p>
      <h1>
        {title}
        <span className="accent-text">.</span>
      </h1>
      <p>{description}</p>
    </div>
  );
}
export function Page({ children }: { children: ReactNode }) {
  return <main className="container content-page">{children}</main>;
}
export function CVButton({ compact = false }: { compact?: boolean }) {
  return (
    <Button
      asChild
      variant="ghost"
      className={compact ? "" : "cv-button"}
      title="Download Kushagra Brandy's CV"
    >
      <a href={cvFile.url} download={cvFile.filename}>
        <Download /> Download CV
      </a>
    </Button>
  );
}
export function ProjectCards({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const Icons = [Code2, Layers3, Cloud];
  return (
    <>
      <div className="project-grid">
        {projects.slice(0, limit).map((project, index) => {
          const Icon = Icons[index] ?? Code2;
          return (
            <article className="project-card" key={project.id}>
              <div
                className={`project-art ${project.visual}`}
                aria-label={`${project.name} project identity artwork`}
              >
                <div className="art-grid" />
                <span className="art-label">{project.category}</span>
                <div className="project-emblem">
                  <Icon strokeWidth={1.3} />
                </div>
                <span className="art-name">{project.name}</span>
                <span className="art-index">0{index + 1}</span>
              </div>
              <div className="project-body">
                <div className="project-title">
                  <h3>{project.name}</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`View ${project.name} details`}
                    onClick={() => setSelected(project)}
                  >
                    <ArrowUpRight />
                  </Button>
                </div>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="project-dialog">
          <DialogTitle>{selected?.name}</DialogTitle>
          <DialogDescription>{selected?.description}</DialogDescription>
          <p className="eyebrow">{selected?.organization}</p>
          <h4>Contributions & focus</h4>
          <ul className="detail-list">
            {selected?.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="container contact-band-inner">
        <div>
          <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
          <h2>
            Let's build something <span className="accent-text">great.</span>
          </h2>
        </div>
        <Button asChild size="lg">
          <Link to="/contact">
            Let's Work Together <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function EmailLink() {
  return (
    <a href={`mailto:${profile.email}`} className="text-link">
      <Mail size={17} />
      {profile.email}
      <ArrowUpRight size={16} />
    </a>
  );
}
