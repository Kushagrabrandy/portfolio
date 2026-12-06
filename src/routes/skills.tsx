import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Code2, Monitor, Server, Database, GitBranch, Network, Lightbulb } from "lucide-react";
import { Page, PageHeading, ContactBand } from "@/components/portfolio/shared";
import { Button } from "@/components/ui/button";
import { skillGroups } from "@/lib/portfolio";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/skills")({
  head: () =>
    pageHead(
      "Technical Skills",
      "Explore Kushagra Brandy’s programming, frontend, backend, database and IT infrastructure skills.",
    ),
  component: Skills,
});
const icons = [Code2, Monitor, Server, Database, GitBranch, Network, Lightbulb];
function Skills() {
  const [category, setCategory] = useState("All");
  return (
    <>
      <Page>
        <PageHeading
          number="02"
          label="TECHNICAL SKILLS"
          title="A versatile technical toolkit"
          description="The technologies and practical knowledge I bring to every challenge — from the first line of code to the underlying infrastructure."
        />
        <div className="filter-bar" aria-label="Skill categories">
          {["All", ...skillGroups.map((group) => group.name)].map((name) => (
            <Button
              key={name}
              size="sm"
              variant={category === name ? "default" : "outline"}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name}
            </Button>
          ))}
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            if (category !== "All" && category !== group.name) return null;
            const Icon = icons[index] ?? Code2;
            return (
              <article key={group.name} className="skill-card">
                <Icon />
                <h2>{group.name}</h2>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Page>
      <ContactBand />
    </>
  );
}
