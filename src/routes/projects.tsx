import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeading, ProjectCards, ContactBand } from "@/components/portfolio/shared";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "Selected Projects",
      "Explore Kushagra Brandy’s contributions to MaturIQ, the Conduit team forum and cloud security and privacy research.",
    ),
  component: Projects,
});
function Projects() {
  return (
    <>
      <Page>
        <PageHeading
          number="05"
          label="SELECTED WORK"
          title="From curiosity to contribution"
          description="Development collaborations and research — each an opportunity to learn, solve problems and make something meaningful."
        />
        <ProjectCards />
      </Page>
      <ContactBand />
    </>
  );
}
