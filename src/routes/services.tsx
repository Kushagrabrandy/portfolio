import { createFileRoute } from "@tanstack/react-router";
import { Layers3, Monitor, Server, Globe, PenTool, Database } from "lucide-react";
import { Page, PageHeading, ContactBand } from "@/components/portfolio/shared";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Development Services",
      "Full-stack development, React and Next.js interfaces, backend APIs, website design, UI/UX and database services by Kushagra Brandy.",
    ),
  component: Services,
});
const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Complete web application development, connecting thoughtful frontend experiences with reliable backend functionality.",
    icon: Layers3,
  },
  {
    title: "Frontend Development",
    description:
      "Responsive, interactive interfaces with React.js and Next.js, shaped around the people who use them.",
    icon: Monitor,
  },
  {
    title: "Backend Development",
    description:
      "Node.js development and REST API development and integration for connected digital solutions.",
    icon: Server,
  },
  {
    title: "Website Design & Development",
    description:
      "Modern websites with responsive layouts and purposeful functionality that reflect your business.",
    icon: Globe,
  },
  {
    title: "UI/UX Design",
    description:
      "User-friendly interfaces and modern digital experiences with clear navigation and considered design.",
    icon: PenTool,
  },
  {
    title: "Database Design & Management",
    description:
      "Database structure, SQL, integration and management to keep your data organized and accessible.",
    icon: Database,
  },
];
function Services() {
  return (
    <>
      <Page>
        <PageHeading
          number="06"
          label="WHAT I DO"
          title="Your ideas. My expertise"
          description="Practical digital solutions, thoughtfully designed and developed around your goals."
        />
        <div className="services-grid">
          {services.map(({ title, description, icon: Icon }) => (
            <article className="service-card" key={title}>
              <Icon />
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </Page>
      <ContactBand />
    </>
  );
}
