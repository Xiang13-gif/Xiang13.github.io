import Image from "next/image";
import { ArrowUpRight, BriefcaseBusiness, Download, FileCheck2, Github, Linkedin, MapPin, SearchCheck, ShieldCheck, TestTube2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { experiences } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";
import { skillGroups } from "@/lib/data/skills";
import { assetPath } from "@/lib/utils";

const deliverySteps = [
  { icon: SearchCheck, title: "Clarify the request", text: "Identify the business objective, affected users and decision owner." },
  { icon: FileCheck2, title: "Specify the behaviour", text: "Define workflow, data, rules, exceptions and acceptance criteria." },
  { icon: TestTube2, title: "Test the change", text: "Link each requirement to UAT, defects, retests and regression evidence." },
  { icon: ShieldCheck, title: "Support release", text: "Make open risks, release gates and production checks visible before sign-off." }
];

const caseSummaries = [
  "Connect the business rule, approval route and document output to the UAT evidence needed for a release decision.",
  "See how I clarified loan-origination requirements, traced the affected journeys and supported UAT and release checks.",
  "See how I clarified FX deal workflow and field behaviour, then helped test and verify the changes."
];

export default function HomePage() {
  const flagship = projects[0];
  const flagshipHref = assetPath(`/projects/${flagship.slug}/`);
  return (
    <div className="portfolio-home">
      <section className="pf-hero" aria-labelledby="profile-name">
        <div className="container pf-hero-grid">
          <div>
            <p className="pf-kicker">Credit operations <span aria-hidden="true">/</span> Banking systems</p>
            <h1 id="profile-name">{profile.name}</h1>
            <p className="pf-role">Banking Systems Business Analyst</p>
            <p className="pf-intro">I turn credit and banking requirements into clear system rules, testable scenarios and evidence for release decisions.</p>
            <div className="pf-hero-actions">
              <a className="pf-cta focus-ring" href="#selected-work">Explore my work</a>
              <a className="pf-cta pf-cta-secondary focus-ring" href={assetPath(profile.resumeUrl)} download>
                <Download size={17} aria-hidden="true" /> Résumé PDF
              </a>
            </div>
            <div className="pf-hero-meta">
              <span><MapPin size={16} aria-hidden="true" /> {profile.location}</span>
              <a href={profile.linkedin} rel="noreferrer" target="_blank" className="focus-ring"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
              <a href={profile.github} rel="noreferrer" target="_blank" className="focus-ring"><Github size={16} aria-hidden="true" /> GitHub</a>
            </div>
          </div>

          <a className="pf-window focus-ring" href={flagshipHref} aria-label="Read the CreditFlow BA Toolkit case study">
            <div className="pf-window-bar">
              <span>CreditFlow BA Toolkit</span>
              <span>Demo · Mock data</span>
            </div>
            {flagship.image ? <Image className="pf-window-image" src={assetPath(flagship.image)} alt={flagship.imageAlt ?? "CreditFlow workspace"} width={1265} height={712} sizes="(min-width: 1024px) 510px, (min-width: 640px) 580px, 92vw" preload /> : null}
            <div className="pf-window-caption"><span>Requirements, approvals & UAT in one workspace</span><ArrowUpRight size={17} aria-hidden="true" /></div>
          </a>
        </div>
      </section>

      <div className="pf-proof">
        <dl className="container pf-proof-grid">
          {profile.proofPoints.slice(0, 3).map((point) => (
            <div key={point.label}>
              <dt>{point.label}</dt>
              <dd><strong>{point.value}</strong><span>{point.detail}</span></dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="container pf-section" id="selected-work" aria-labelledby="featured-work">
        <div className="pf-section-head">
          <div><p className="pf-kicker">Portfolio</p><h2 id="featured-work">Selected work</h2></div>
          <p>One interactive case built with mock data, alongside two anonymised examples from professional banking work.</p>
        </div>
        <div className="pf-work-grid">
          {projects.map((project, index) => (
            <article className={index === 0 ? "pf-work pf-feature" : "pf-work"} key={project.slug}>
              <div>
                <p className="pf-kicker">{index === 0 ? "Interactive portfolio project" : "Anonymised professional case"}</p>
                <h3><a href={assetPath(`/projects/${project.slug}/`)} className="focus-ring">{project.title}</a></h3>
                <p>{caseSummaries[index] ?? project.summary}</p>
                <ul className="pf-tags" aria-label="Topics">{project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
              <div className="pf-links">
                <a href={assetPath(`/projects/${project.slug}/`)} className="focus-ring">Read case study</a>
                {project.live ? <a href={project.live} rel="noreferrer" target="_blank" className="focus-ring">Open live demo <span className="sr-only">(opens in new tab)</span></a> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-method" aria-labelledby="delivery-method">
        <div className="container pf-section">
          <div className="pf-section-head">
            <div><p className="pf-kicker">Delivery method</p><h2 id="delivery-method">From requirements to release</h2></div>
            <p>How I connect business intent to what gets built, tested and signed off.</p>
          </div>
          <ol className="pf-step-grid">
            {deliverySteps.map((step) => <li key={step.title}>
              <step.icon size={21} aria-hidden="true" />
              <h3>{step.title}</h3><p>{step.text}</p>
            </li>)}
          </ol>
        </div>
      </section>

      <section className="container pf-section pf-experience" aria-labelledby="experience-snapshot">
        <div className="pf-section-head">
          <div><p className="pf-kicker">Experience</p><h2 id="experience-snapshot">Banking delivery since 2019</h2></div>
          <Button asChild variant="outline"><a href={assetPath("/experience/")}>Full experience</a></Button>
        </div>
        <ol className="pf-timeline">
          {experiences.map((experience) => <li key={experience.title}>
            <div><p className="pf-period">{experience.period}</p><p className="pf-company">{experience.company}</p></div>
            <div><h3>{experience.title}</h3><p>{experience.summary}</p>
              <ul className="pf-tags" aria-label="Domains">{experience.domains.map((domain) => <li key={domain}>{domain}</li>)}</ul>
            </div>
          </li>)}
        </ol>
        <details className="pf-evidence">
          <summary>Skills and supporting evidence</summary>
          <div className="pf-skill-grid">
            {skillGroups.map((group) => {
              const external = group.href.startsWith("http");
              return <a className="focus-ring" href={external ? group.href : assetPath(group.href)} key={group.title} {...(external ? {target: "_blank", rel: "noreferrer"} : {})}>
                <strong>{group.title}</strong><span>{group.evidence}</span>
              </a>;
            })}
          </div>
        </details>
      </section>

      <section className="container pf-contact" aria-labelledby="contact-heading">
        <div><p className="pf-kicker"><BriefcaseBusiness size={16} aria-hidden="true" /> Contact</p><h2 id="contact-heading">Let’s discuss banking systems work.</h2></div>
        <Button asChild size="lg" variant="primary"><a href={assetPath("/contact/")}>Get in touch</a></Button>
      </section>
    </div>
  );
}
