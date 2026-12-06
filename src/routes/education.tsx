import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { Page, PageHeading, ContactBand } from "@/components/portfolio/shared";
import { education } from "@/lib/portfolio";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/education")({
  head: () =>
    pageHead(
      "Education",
      "Kushagra Brandy’s engineering degree from JAMK Finland and qualifications in software engineering and ICT.",
    ),
  component: Education,
});
function Education() {
  return (
    <>
      <Page>
        <PageHeading
          number="04"
          label="EDUCATION"
          title="Built on a strong foundation"
          description="A journey from hands-on ICT training to engineering, software development and research."
        />
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.title}>
              <div className="education-top">
                <span>{item.years}</span>
                <span>{item.status}</span>
              </div>
              <GraduationCap />
              <h2>{item.title}</h2>
              <h3>{item.school}</h3>
              <p>
                {item.subject}
                <br />
                {item.country}
              </p>
            </article>
          ))}
        </div>
      </Page>
      <ContactBand />
    </>
  );
}
