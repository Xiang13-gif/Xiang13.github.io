import type { Metadata } from "next";
import { ArrowUpRight, FileCheck2, Workflow } from "lucide-react";

import { PageHeading } from "@/components/page-heading";
import { ProjectCard } from "@/components/project-card";
import { absoluteUrl } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore the CreditFlow case, a focused document automation demo, banking process diagrams, and anonymised loan origination and FX examples.",
  alternates: { canonical: absoluteUrl("/projects") }
};

const supportingWork = [
  {
    icon: FileCheck2,
    label: "Companion demo · Mock data",
    title: "Business Document Generation",
    description: "Compare an evidence-ready credit memo with one that cannot be approved. Follow the sources, checklist rules and reviewer actions.",
    main: "Open memo demo",
    href: "https://xiang13-gif.github.io/business-document-generation-automation/memo/",
    code: "https://github.com/Xiang13-gif/business-document-generation-automation"
  },
  {
    icon: Workflow,
    label: "Process modelling · Reference library",
    title: "Banking Process Flow Diagrams",
    description: "Use Mermaid diagrams for loan origination, SME onboarding, KYC and corporate payments to discuss handoffs and exceptions.",
    main: "Browse the diagrams",
    href: "https://github.com/Xiang13-gif/business-process-flow-diagrams"
  }
];

export default function ProjectsPage() {
  return (
    <>
      <PageHeading
        eyebrow="Projects & evidence"
        title="See how a banking change moves from requirements to release."
        description="Start with a live credit case, then explore a specific control or read how I supported real-world loan origination and FX changes."
      />
      <section className="section">
        <div className="container grid gap-5 lg:grid-cols-2">
          <div className="lg:row-span-2"><ProjectCard featured project={projects[0]} /></div>
          {projects.slice(1).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
      <section className="section border-t" aria-labelledby="supporting-work">
        <div className="container">
          <span className="eyebrow">Supporting work</span>
          <h2 id="supporting-work" className="mb-6 mt-3 text-3xl font-semibold">Go deeper into one control</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {supportingWork.map((item) => (
              <article key={item.title} className="rounded-xl border bg-card p-5 sm:p-6">
                <item.icon className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
                <p className="text-xs font-semibold text-muted-foreground">{item.label}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                  <a className="focus-ring inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline" href={item.href}>
                    {item.main} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {item.code ? <a className="focus-ring underline underline-offset-4" href={item.code}>Read the README</a> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y bg-card py-8">
        <div className="container grid gap-6 text-sm leading-6 text-muted-foreground md:grid-cols-3">
          <div><p className="font-semibold text-foreground">Portfolio Project</p><p className="mt-2">Built independently with mock data, public code, tests, and a live demo.</p></div>
          <div><p className="font-semibold text-foreground">Professional Experience</p><p className="mt-2">Based on verified work history, summarized at contribution level only.</p></div>
          <div><p className="font-semibold text-foreground">Evidence Boundary</p><p className="mt-2">No internal screenshot, requirement ID, client data, policy wording, or production detail is published.</p></div>
        </div>
      </section>
    </>
  );
}
