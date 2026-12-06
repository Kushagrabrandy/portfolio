import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeading, CVButton, EmailLink, ContactBand } from "@/components/portfolio/shared";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About",
      "Meet Kushagra Brandy, a JAMK ICT engineering graduate with over eight years of IT experience, based in Joroinen, Finland.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <Page>
        <PageHeading
          number="01"
          label="ABOUT ME"
          title="The person behind the code"
          description="An engineering mindset. A creative approach. A genuine curiosity for what comes next."
        />
        <div className="about-grid">
          <img className="about-portrait" src="/images/portrait.webp" alt="Kushagra Brandy" />
          <div className="about-copy">
            <h2>
              Hello, I'm Kushagra<span className="accent-text">.</span>
            </h2>
            <p>
              I'm a Bachelor of Engineering graduate in Information and Communication Technology
              from JAMK University of Applied Sciences, Finland.
            </p>
            <p>
              With over eight years of professional experience in IT operations and technical
              support, I've developed a strong foundation in website development, network
              infrastructure, database management and troubleshooting.
            </p>
            <p>
              My interests include full-stack development, modern web technologies, UI/UX design and
              cloud computing.
            </p>
            <p>
              I enjoy solving technical problems, learning new technologies and transforming ideas
              into practical digital solutions.
            </p>
            <div className="fact-grid">
              <div className="fact">
                <strong>8+ years</strong>
                <span>Professional IT experience</span>
              </div>
              <div className="fact">
                <strong>B.Eng. in ICT</strong>
                <span>JAMK · Finland</span>
              </div>
              <div className="fact">
                <strong>Joroinen, Finland</strong>
                <span>Where I call home</span>
              </div>
              <div className="fact">
                <strong>Full-Stack Development</strong>
                <span>From interfaces to infrastructure</span>
              </div>
            </div>
            <CVButton />
            <div className="mt-6">
              <EmailLink />
            </div>
          </div>
        </div>
      </Page>
      <ContactBand />
    </>
  );
}
