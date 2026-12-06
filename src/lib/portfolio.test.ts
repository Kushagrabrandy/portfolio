import { describe, it, expect } from "vitest";
import {
  profile,
  projects,
  education,
  buildContactDraft,
  contactFormAction,
  cvFile,
} from "./portfolio";
describe("Supplied portfolio facts", () => {
  it("downloads the supplied CV with a professional filename", () => {
    expect(cvFile.url).toBe("/documents/Kushagra-Brandy-CV.pdf");
    expect(cvFile.filename).toBe("Kushagra-Brandy-CV.pdf");
  });
  it("delivers the contact form to the owner through FormSubmit", () => {
    expect(contactFormAction).toBe("https://formsubmit.co/kushagrabrandy.fi@gmail.com");
  });
  it("uses the supplied contact destination", () => {
    expect(profile.email).toBe("kushagrabrandy.fi@gmail.com");
    expect(profile.phone).toBe("+358 41 3277537");
    expect(profile.location).toBe("Joroinen, Finland");
  });
  it("records the completed JAMK qualification accurately", () => {
    expect(education[0]).toMatchObject({
      school: "JAMK University of Applied Sciences",
      title: "Bachelor of Engineering (B.Eng.)",
      years: "2023–2026",
      status: "Graduated",
    });
  });
  it("credits MaturIQ as a contribution, not sole ownership", () => {
    expect(projects[0]?.description).toContain(
      "Contributed to frontend and administration-side development",
    );
    expect(projects[0]?.details).toContain("Explored Neon Database integration");
  });
  it("builds a real email draft with encoded user input", () => {
    const draft = buildContactDraft({
      name: "Test Visitor",
      email: "visitor@example.com",
      subject: "Website & API",
      message: "I would like to discuss a website.",
    });
    const url = new URL(draft);
    expect(url.pathname).toBe("kushagrabrandy.fi@gmail.com");
    expect(url.searchParams.get("subject")).toBe("Website & API");
    expect(url.searchParams.get("body")).toBe(
      "Name: Test Visitor\nEmail: visitor@example.com\n\nI would like to discuss a website.",
    );
  });
});
