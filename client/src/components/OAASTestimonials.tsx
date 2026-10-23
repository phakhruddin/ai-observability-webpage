import { Card } from "@/components/ui/card";
import { Activity, CircleDollarSign, GitBranch, ShieldCheck } from "lucide-react";

const workflowExamples = [
  { title: "Trace the full execution", description: "Connect prompts, model calls, retrieval, and tools so an investigation starts with context.", icon: GitBranch },
  { title: "Review agent behavior", description: "Make handoffs, decisions, and multi-step execution easier to inspect across a workflow.", icon: Activity },
  { title: "Put cost in context", description: "Relate usage signals to features and workflow paths instead of reviewing invoices in isolation.", icon: CircleDollarSign },
  { title: "Apply privacy-aware controls", description: "Choose how sensitive fields are handled in traces and evaluations for your environment.", icon: ShieldCheck },
];

export function OAASTestimonials() {
  return (
    <section className="bg-background py-20">
      <div className="container">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Operational patterns</p>
          <h2 className="mt-4 text-4xl font-bold">A clearer way to inspect AI workflows.</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Use these patterns as a starting point for the questions your team wants to answer in production.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {workflowExamples.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="border-border/70 bg-card/60 p-7">
              <Icon className="h-6 w-6 text-accent" />
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
