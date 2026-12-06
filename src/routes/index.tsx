import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Code2,
  Atom,
  Database,
  Braces,
  Terminal,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CVButton, ProjectCards, ContactBand } from "@/components/portfolio/shared";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Full-Stack Developer & ICT Professional",
      "Kushagra Brandy, Full-Stack Web Developer and ICT Professional in Finland. Explore projects, technical skills and 8+ years of IT experience.",
      true,
    ),
  component: Index,
});
const titles = [
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "ICT Professional",
];
function Index() {
  const [title, setTitle] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setTitle((value) => (value + 1) % titles.length), 3000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <main>
      <section className="hero">
        <img className="hero-background" src="/images/hero-bg.webp" alt="" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="availability">
              <i /> Open to opportunities
            </span>
            <p className="eyebrow">HELLO, I'M KUSHAGRA BRANDY</p>
            <h1>
              Building Digital
              <br />
              Experiences Through
              <br />
              <span className="accent-text">Code & Creativity.</span>
            </h1>
            <div className="rotating-title">
              <span>&lt;/&gt;</span> {titles[title]}
              <span className="title-cursor" />
            </div>
            <p className="hero-description">
              I'm a Full-Stack Web Developer and ICT Professional with 8+ years of experience in IT
              operations and technical support. I specialize in building modern web applications,
              responsive interfaces and scalable digital solutions.
            </p>
            <div className="hero-actions">
              <Button asChild>
                <Link to="/projects">
                  View My Projects <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">
                  Let's Work Together <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={13} /> Joroinen, Finland
              </span>
              <CVButton />
            </div>
          </div>
          <div className="portrait-stage">
            <span className="portrait-corner">&lt;/&gt;</span>
            <div className="portrait-frame">
              <img
                src="/images/portrait.webp"
                alt="Kushagra Brandy, Full-Stack Web Developer and ICT Professional"
                fetchPriority="high"
              />
            </div>
            <div className="portrait-caption">
              <Code2 size={27} />
              <div>
                <strong>Ideas into digital experiences.</strong>
                <small>DEVELOPMENT · DESIGN · TECHNOLOGY</small>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="stats-band" aria-label="Professional highlights">
        <div className="container stats-inner">
          <div className="stat">
            <strong>
              8<span>+</span>
            </strong>
            <p>
              Years of
              <br />
              IT experience
            </p>
          </div>
          <div className="stat">
            <strong>
              B.Eng<span>.</span>
            </strong>
            <p>
              Information & Communication
              <br />
              Technology
            </p>
          </div>
          <div className="stat">
            <strong>
              Full<span>-</span>Stack
            </strong>
            <p>
              Frontend to backend
              <br />
              development
            </p>
          </div>
          <div className="stat">
            <MapPin size={25} />
            <div>
              <strong>Finland</strong>
              <p>Based in Joroinen</p>
            </div>
          </div>
        </div>
      </section>
      <section className="container home-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">
              <span>01 /</span> SELECTED WORK
            </p>
            <h2>
              Ideas brought to life<span className="accent-text">.</span>
            </h2>
            <p>A selection of development projects and research.</p>
          </div>
          <Link to="/projects" className="text-link">
            All Projects <ArrowUpRight size={16} />
          </Link>
        </div>
        <ProjectCards />
      </section>
      <section className="tech-strip" aria-label="Core technologies">
        <div className="container tech-inner">
          <span>
            MY EVERYDAY
            <br />
            TOOLKIT
          </span>
          <strong>
            <Atom size={22} />
            React
          </strong>
          <strong>
            <Braces size={22} />
            Next.js
          </strong>
          <strong>
            <Terminal size={22} />
            Node.js
          </strong>
          <strong>
            <Cpu size={22} />
            TypeScript
          </strong>
          <strong>
            <Database size={22} />
            SQL
          </strong>
          <strong>
            <Code2 size={22} />
            Python
          </strong>
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
