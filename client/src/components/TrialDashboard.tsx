import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trackIntegrationConnect, trackRecommendationClick } from "@/lib/dashboardAnalytics";
import { AlertCircle, Database, Slack, Cloud, GitBranch, CheckCircle2 } from "lucide-react";

const integrations = [
  { name: "CloudWatch", icon: <Cloud className="h-5 w-5" />, status: "Available to review" },
  { name: "Slack", icon: <Slack className="h-5 w-5" />, status: "Available to review" },
  { name: "Kubernetes", icon: <GitBranch className="h-5 w-5" />, status: "Available to review" },
  { name: "Database", icon: <Database className="h-5 w-5" />, status: "Available to review" },
];

const workflowAreas = [
  {
    title: "Trace context",
    value: "Review",
    description: "Inspect prompts, model calls, retrieval, tools, and decisions in one workflow view.",
    icon: <Database className="h-7 w-7 text-accent opacity-70" />,
  },
  {
    title: "Alert behavior",
    value: "Explore",
    description: "Review the signals and routing questions that matter for your AI operations.",
    icon: <AlertCircle className="h-7 w-7 text-accent opacity-70" />,
  },
  {
    title: "Agent handoffs",
    value: "Inspect",
    description: "Follow delegation, tool calls, retries, and handoffs across a multi-step execution.",
    icon: <GitBranch className="h-7 w-7 text-accent opacity-70" />,
  },
  {
    title: "Response signals",
    value: "Compare",
    description: "Bring quality, performance, privacy, and cost questions into the same trace context.",
    icon: <CheckCircle2 className="h-7 w-7 text-accent opacity-70" />,
  },
];

export function TrialDashboard() {
  return (
    <div className="space-y-8">
      <Card className="border-accent/20 bg-gradient-to-r from-accent/10 to-accent/5 p-6">
        <h3 className="text-lg font-semibold text-foreground">Evaluation workspace</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Use this view to organize the traces, integrations, and operational questions you want to discuss with the OpsNexAI team.
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {workflowAreas.map((area) => (
          <Card key={area.title} className="border-border bg-card p-6">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="mb-1 text-sm text-muted-foreground">{area.title}</p>
                <p className="text-2xl font-bold text-foreground">{area.value}</p>
              </div>
              {area.icon}
            </div>
            <p className="text-xs leading-5 text-muted-foreground">{area.description}</p>
          </Card>
        ))}
      </div>

      <Card className="border-accent/20 bg-accent/5 p-6">
        <h3 className="text-lg font-semibold text-foreground">Cost and quality context</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Connect provider usage, prompt versions, retries, model routing, tool calls, and user workflows before deciding what to investigate or change.
        </p>
      </Card>

      <Card className="border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Integration paths</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {integrations.map((integration) => (
            <div key={integration.name} className="rounded-lg border border-border/50 bg-background/50 p-4">
              <div className="mb-3 flex items-start justify-between">
                <div className="text-accent">{integration.icon}</div>
                <CheckCircle2 className="h-5 w-5 text-accent/70" />
              </div>
              <h4 className="mb-1 font-semibold text-foreground">{integration.name}</h4>
              <p className="mb-3 text-xs text-muted-foreground">{integration.status}</p>
              <Button size="sm" variant="outline" className="h-8 w-full text-xs" onClick={() => trackIntegrationConnect(integration.name)}>
                Review path
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Suggested evaluation questions</h3>
        <div className="space-y-3">
          <button className="w-full rounded-lg border border-accent/20 bg-accent/10 p-4 text-left transition-colors hover:border-accent/40" onClick={() => trackRecommendationClick("Trace representative workflow")}>
            <p className="mb-1 text-sm font-medium text-foreground">Trace a representative workflow</p>
            <p className="text-xs text-muted-foreground">Choose an AI path where prompt, model, tool, and outcome context would help your team investigate behavior.</p>
          </button>
          <button className="w-full rounded-lg border border-accent/20 bg-accent/10 p-4 text-left transition-colors hover:border-accent/40" onClick={() => trackRecommendationClick("Review notification path")}>
            <p className="mb-1 text-sm font-medium text-foreground">Review the notification path</p>
            <p className="text-xs text-muted-foreground">Discuss where operational findings should be reviewed and who should be involved.</p>
          </button>
          <button className="w-full rounded-lg border border-accent/20 bg-accent/10 p-4 text-left transition-colors hover:border-accent/40" onClick={() => trackRecommendationClick("Define workflow dashboard")}>
            <p className="mb-1 text-sm font-medium text-foreground">Define a workflow dashboard</p>
            <p className="text-xs text-muted-foreground">Identify the quality, performance, privacy, and cost signals your team wants to compare.</p>
          </button>
        </div>
      </Card>
    </div>
  );
}
