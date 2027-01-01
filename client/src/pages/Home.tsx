import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  CircleDollarSign,
  Eye,
  GitBranch,
  LockKeyhole,
  MessageSquareText,
  Network,
  Play,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { trackCTAClick } from "@/lib/analytics";

const capabilities = [
  {
    icon: GitBranch,
    title: "Trace-level evaluation",
    description: "Follow an AI request across prompts, model calls, retrieval, tools, and decisions so quality issues have a useful starting point.",
  },
  {
    icon: Network,
    title: "Context graphs for agents",
    description: "Map agent handoffs, tool calls, dependencies, and execution context in one view instead of piecing together disconnected logs.",
  },
  {
    icon: CircleDollarSign,
    title: "Cost attribution",
    description: "Connect model usage and execution context to teams, features, workflows, or customers so cost conversations have operational context.",
  },
  {
    icon: MessageSquareText,
    title: "Prompt management and evaluation",
    description: "Keep prompt versions, evaluations, and production observations close enough to compare changes with the behavior they produce.",
  },
  {
    icon: ShieldCheck,
    title: "Real-time guardrails",
    description: "Create a point of control for risky inputs, outputs, and actions as AI moves from experimentation into user-facing workflows.",
  },
  {
    icon: LockKeyhole,
    title: "Privacy and PII controls",
    description: "Choose how sensitive fields are handled in traces and evaluations with privacy-aware controls for operational data.",
  },
  {
    icon: Activity,
    title: "Performance analytics",
    description: "See latency, errors, throughput, quality signals, and cost together so teams can prioritize the next reliability improvement.",
  },
  {
    icon: Bot,
    title: "Multi-agent operations",
    description: "Operate systems where multiple agents collaborate, delegate, and call tools without losing the thread of what happened.",
  },
];

const problems = [
  "A passing uptime check can hide an agent that chose the wrong tool, lost context, or returned an unsafe answer.",
  "A provider invoice can show spend, but not which workflow, prompt, retry, or agent decision created it.",
  "Disconnected logs make it difficult to explain why a production response changed after a prompt or model update.",
];

const useCases = [
  { label: "Customer-facing copilots", description: "Trace answer quality, retrieval context, and guardrail decisions before they become support tickets." },
  { label: "Agentic workflows", description: "Understand delegation, tool calls, retries, and handoffs across a multi-step execution." },
  { label: "AI platform teams", description: "Give application, infrastructure, and security teams a shared operational view of AI behavior." },
  { label: "Model and prompt teams", description: "Compare evaluations and production traces when changing prompts, models, or routing logic." },
];

const steps = [
  { number: "01", title: "Instrument", description: "Connect the applications, model calls, tools, and workflows you need to understand." },
  { number: "02", title: "Observe", description: "Follow requests and agent context across the full execution path." },
  { number: "03", title: "Evaluate", description: "Apply quality, cost, performance, privacy, and safety signals to real traces." },
  { number: "04", title: "Act", description: "Route issues to the people and controls that can improve the next execution." },
];

export default function Home() {
  const [activeCapability, setActiveCapability] = useState(0);
  const active = capabilities[activeCapability];
  const ActiveIcon = active.icon;

  const goToContact = (label: string) => {
    trackCTAClick(label, "/contact");
    window.location.href = "/contact";
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="container flex items-center justify-between py-4">
          <a href="#top" className="flex items-center gap-3" aria-label="OpsNexAI home">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663368978606/GWgqcpimJSVMFDBDwVraz6/opsnexai-logo-HLgEBJHg8vYg8ucjYTDx3j.webp"
              alt="OpsNexAI"
              className="h-9 w-auto"
            />
            <span className="hidden text-sm font-semibold tracking-wide text-muted-foreground sm:inline">AI observability</span>
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            <a href="#capabilities" className="text-sm text-muted-foreground transition-colors hover:text-accent">Capabilities</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-accent">How it works</a>
            <a href="#use-cases" className="text-sm text-muted-foreground transition-colors hover:text-accent">Use cases</a>
            <a href="#insights" className="text-sm text-muted-foreground transition-colors hover:text-accent">Insights</a>
          </nav>
          <Button onClick={() => goToContact("Header contact CTA")} size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Talk to the team <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-border/60 py-20 sm:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(29,211,187,0.14),transparent_32%),radial-gradient(circle_at_90%_10%,rgba(70,110,255,0.15),transparent_28%)]" />
          <div className="container relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-sm text-accent">
                <Sparkles className="h-4 w-4" /> Built for production AI systems
              </div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                AI observability for reliable LLM applications and multi-agent systems.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Trace decisions, detect failures, control cost, and apply guardrails as AI moves from prototype to production.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => goToContact("Hero contact CTA")} className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Discuss your AI stack <ArrowRight className="h-4 w-4" />
                </Button>
                <a href="#how-it-works">
                  <Button size="lg" variant="outline" className="w-full gap-2 sm:w-auto">
                    See how it works <Play className="h-4 w-4" />
                  </Button>
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {['Trace the full execution path', 'Evaluate behavior in context', 'Operate with control'].map((item) => (
                  <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" />{item}</span>
                ))}
              </div>
            </div>

            <div className="relative rounded-2xl border border-accent/20 bg-card/80 p-4 shadow-2xl shadow-accent/5 sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-accent">OpsNexAI / execution view</p>
                  <p className="mt-1 font-semibold">Order assistant · trace 8f2a</p>
                </div>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-xs text-amber-300">Needs review</span>
              </div>
              <div className="space-y-3">
                {[
                  ['User request', 'Find a replacement part'],
                  ['Planner agent', 'Delegated inventory lookup'],
                  ['Inventory tool', 'Returned candidate parts'],
                  ['Evaluation', 'Context mismatch detected'],
                ].map(([label, value], index) => (
                  <div key={label} className="flex gap-3 rounded-xl border border-border/60 bg-background/50 p-3">
                    <div className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${index === 3 ? 'bg-amber-400' : 'bg-accent'}`} />
                    <div className="min-w-0"><p className="text-xs text-muted-foreground">{label}</p><p className="truncate text-sm font-medium">{value}</p></div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-secondary/70 p-3"><p className="text-xs text-muted-foreground">Model calls</p><p className="mt-1 font-semibold">Trace</p></div>
                <div className="rounded-lg bg-secondary/70 p-3"><p className="text-xs text-muted-foreground">Tool calls</p><p className="mt-1 font-semibold">Context</p></div>
                <div className="rounded-lg bg-secondary/70 p-3"><p className="text-xs text-muted-foreground">Decision</p><p className="mt-1 font-semibold text-amber-300">Review</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="problems" className="border-b border-border/60 py-20 sm:py-24">
          <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">The production gap</p>
              <h2 className="mt-4 max-w-xl text-4xl font-bold sm:text-5xl">AI can be available and still be unreliable.</h2>
            </div>
            <div className="grid gap-4">
              {problems.map((problem, index) => (
                <div key={problem} className="flex gap-4 rounded-xl border border-border/70 bg-card/50 p-5">
                  <span className="font-mono text-sm text-accent">0{index + 1}</span>
                  <p className="leading-7 text-muted-foreground">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="capabilities" className="py-20 sm:py-24">
          <div className="container">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">One operational view</p>
              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">See what happened, why it happened, and what to do next.</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">OpsNexAI brings the context around AI behavior into the same workflow as the signals teams already use to operate production systems.</p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {capabilities.map((capability, index) => {
                  const Icon = capability.icon;
                  return (
                    <button key={capability.title} onClick={() => setActiveCapability(index)} className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-colors ${activeCapability === index ? 'border-accent/50 bg-accent/10' : 'border-border/70 bg-card/40 hover:border-accent/30'}`}>
                      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${activeCapability === index ? 'text-accent' : 'text-muted-foreground'}`} />
                      <span><span className="block font-semibold">{capability.title}</span><span className="mt-1 block text-sm text-muted-foreground">{capability.description}</span></span>
                    </button>
                  );
                })}
              </div>
              <Card className="flex min-h-[360px] flex-col justify-between border-accent/20 bg-gradient-to-br from-card to-secondary/30 p-7 sm:p-9">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent"><ActiveIcon className="h-6 w-6" /></div>
                  <p className="mt-8 text-sm uppercase tracking-[0.18em] text-accent">Capability {String(activeCapability + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 text-3xl font-bold">{active.title}</h3>
                  <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">{active.description}</p>
                </div>
                <div className="mt-8 rounded-xl border border-border/70 bg-background/50 p-4 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Operational question:</span> What context would your team need to investigate this behavior without switching between five tools?
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-y border-border/60 bg-card/40 py-20 sm:py-24">
          <div className="container">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">How it works</p><h2 className="mt-4 text-4xl font-bold sm:text-5xl">From first trace to confident action.</h2></div>
              <p className="max-w-md text-muted-foreground">Start with the paths that matter most. Expand the operational picture as your AI systems become more complex.</p>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.title} className="relative rounded-xl border border-border/70 bg-background/50 p-6">
                  <span className="font-mono text-sm text-accent">{step.number}</span>
                  <Workflow className="mt-8 h-6 w-6 text-accent" />
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
                  {index < steps.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 text-accent md:block" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="py-20 sm:py-24">
          <div className="container">
            <div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Use cases</p><h2 className="mt-4 text-4xl font-bold sm:text-5xl">A shared control plane for teams shipping AI.</h2></div>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {useCases.map((useCase) => <Card key={useCase.label} className="border-border/70 bg-card/50 p-6"><Eye className="h-5 w-5 text-accent" /><h3 className="mt-6 text-xl font-bold">{useCase.label}</h3><p className="mt-3 leading-7 text-muted-foreground">{useCase.description}</p></Card>)}
            </div>
          </div>
        </section>

        <section id="interactive-demo" className="border-y border-border/60 bg-secondary/30 py-4"><InteractiveDemo /></section>

        <section id="insights" className="py-20 sm:py-24">
          <div className="container">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Insights</p><h2 className="mt-4 text-4xl font-bold sm:text-5xl">The operational context behind reliable AI.</h2></div><ScanSearch className="hidden h-10 w-10 text-accent/60 md:block" /></div>
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              <Card className="border-border/70 bg-card/60 p-7"><p className="text-sm text-accent">01 / Reliability</p><h3 className="mt-4 text-2xl font-bold">Why uptime monitoring alone is insufficient for agentic AI</h3><p className="mt-4 leading-7 text-muted-foreground">An endpoint can respond successfully while an agent selects the wrong tool, loops through unnecessary steps, loses important context, or produces an answer that fails the task. Agent reliability requires visibility into decisions and outcomes, not only whether a request returned a response.</p></Card>
              <Card className="border-border/70 bg-card/60 p-7"><p className="text-sm text-accent">02 / Cost control</p><h3 className="mt-4 text-2xl font-bold">Why AI cost optimization needs trace-level context</h3><p className="mt-4 leading-7 text-muted-foreground">Provider invoices show aggregate usage, but optimization decisions happen inside a trace. Teams need to connect spend to prompts, retries, model routing, tool calls, and user or product workflows before deciding what to cache, shorten, reroute, or evaluate.</p></Card>
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-accent/10 py-16">
          <div className="container flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Start with the hard question</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">What would your team need to see when an AI workflow fails?</h2></div><Button size="lg" onClick={() => goToContact("Bottom contact CTA")} className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90">Talk to OpsNexAI <ArrowRight className="h-4 w-4" /></Button></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
