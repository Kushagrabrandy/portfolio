import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeading, ContactBand } from "@/components/portfolio/shared";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead(
      "Professional Experience",
      "Kushagra Brandy’s experience in ICT operations, technical support, website development and freelance web design.",
    ),
  component: Experience,
});
function Experience() {
  return (
    <>
      <Page>
        <PageHeading
          number="03"
          label="PROFESSIONAL EXPERIENCE"
          title="Experience that makes a difference"
          description="Over eight years working at the intersection of people, technology and practical problem-solving."
        />
        <div className="timeline">
          <article className="timeline-item">
            <p className="eyebrow">2014 — 2023 · SRI LANKA</p>
            <h2>ICT Officer</h2>
            <h3>Skills Development Fund Limited</h3>
            <ul className="detail-list">
              {[
                "Developed, updated and maintained organizational websites.",
                "Managed network infrastructure and connectivity.",
                "Provided hardware and software technical support.",
                "Managed telephone systems and internal communication infrastructure.",
                "Maintained databases and supported data management.",
                "Provided basic IT training to government-sector employees.",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="timeline-item">
            <p className="eyebrow">ONGOING FREELANCE ACTIVITY</p>
            <h2>Freelance Web Designer / Developer</h2>
            <h3>Independent client projects</h3>
            <ul className="detail-list">
              {[
                "Designed and developed websites based on client requirements.",
                "Created responsive website layouts.",
                "Developed website functionality.",
                "Maintained and improved existing websites.",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </Page>
      <ContactBand />
    </>
  );
}
