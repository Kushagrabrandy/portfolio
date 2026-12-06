import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Page, PageHeading } from "@/components/portfolio/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile, buildContactDraft } from "@/lib/portfolio";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Get in touch with Kushagra Brandy in Joroinen, Finland for development opportunities, freelance projects and collaborations.",
    ),
  component: Contact,
});
function Contact() {
  const [draft, setDraft] = useState<string | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = buildContactDraft({
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      subject: String(data.get("subject") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    });
    setDraft(url);
    window.location.href = url;
  }
  return (
    <Page>
      <PageHeading
        number="07"
        label="GET IN TOUCH"
        title="Let's start a conversation"
        description="Have a project in mind, a role to discuss or an idea to explore? I'd love to hear from you."
      />
      <div className="contact-grid">
        <div className="contact-info">
          <h2>
            Good things start
            <br />
            with a <span className="accent-text">hello.</span>
          </h2>
          <p>
            I'm open to software development opportunities, freelance projects and collaborations
            with people who care about what they build.
          </p>
          <div className="contact-item">
            <Mail />
            <div>
              <small>EMAIL</small>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>
          <div className="contact-item">
            <Phone />
            <div>
              <small>PHONE</small>
              <a href="tel:+358413277537">{profile.phone}</a>
            </div>
          </div>
          <div className="contact-item">
            <MapPin />
            <div>
              <small>LOCATION</small>
              <span>{profile.location}</span>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-row">
            <div>
              <label htmlFor="name">Your name</label>
              <Input
                id="name"
                name="name"
                placeholder="Full name"
                required
                minLength={2}
                maxLength={100}
              />
            </div>
            <div>
              <label htmlFor="email">Email address</label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </div>
          </div>
          <div>
            <label htmlFor="subject">Subject</label>
            <Input
              id="subject"
              name="subject"
              placeholder="What would you like to discuss?"
              required
              minLength={3}
              maxLength={200}
            />
          </div>
          <div>
            <label htmlFor="message">Your message</label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell me a little about your project or opportunity…"
              required
              minLength={10}
              maxLength={5000}
            />
          </div>
          <Button type="submit" size="lg" className="self-start">
            Compose Email <ArrowUpRight />
          </Button>
          <p className="form-note">
            Opens your email app with your message ready to send. Nothing is sent automatically.
          </p>
          {draft && (
            <p className="form-note" role="status">
              Your email draft is ready. If your email app didn't open,{" "}
              <a className="text-link" href={draft}>
                open the draft again <ArrowUpRight size={12} />
              </a>{" "}
              or email {profile.email} directly.
            </p>
          )}
        </form>
      </div>
    </Page>
  );
}
