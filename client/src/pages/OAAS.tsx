import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, AlertCircle, TrendingUp, MessageSquare, Clock, CheckCircle, Home } from "lucide-react";
import { useLocation } from "wouter";
import { OAASTestimonials } from "@/components/OAASTestimonials";

/**
 * OpsNexAI Product Page
 *
 * Showcases OpsNexAI (Observability-as-a-Service) as a key product offering
 * within the OpsNexAI platform. Highlights AI-powered log analysis for SMBs.
 *
 * Design: Dark theme with teal accents, professional tech aesthetic
 */
export default function OpsNexAI() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-foreground">OpsNexAI</h1>
          <Button
            onClick={() => setLocation("/")}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            Home
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        <div
          className="absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663368978606/GWgqcpimJSVMFDBDwVraz6/oaas-hero-background-gVu6NcGw5CuzdoLFeQpz6p.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">AI-Powered Log Analysis</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            OpsNexAI: AI DevOps Assistant
            <br />
            <span className="text-accent">That Explains Your Logs</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stop drowning in logs. OpsNexAI transforms chaotic log streams into actionable insights,
            delivered directly to Slack. Use trace and event context to support investigation without relying on disconnected views.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-background"
              onClick={() => setLocation("/contact")}
            >
              Schedule Demo <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const element = document.getElementById("features");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Learn More
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-6 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">Trace</div>
              <p className="text-sm text-muted-foreground">Context to inspect</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">Live</div>
              <p className="text-sm text-muted-foreground">Workflow visibility</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">Flexible</div>
              <p className="text-sm text-muted-foreground">Evaluation path</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Production AI problems</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 border-border/50 bg-background/50">
              <AlertCircle className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">Alert Fatigue</h3>
              <p className="text-muted-foreground">
                High-volume alert streams can make it difficult to identify which signals matter and where an investigation should begin.
              </p>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <Clock className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">Slow Root Cause Analysis</h3>
              <p className="text-muted-foreground">
                When incidents happen, teams often need to connect many log lines and execution signals to understand what went wrong.
              </p>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <TrendingUp className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">Expensive Tools</h3>
              <p className="text-muted-foreground">
                Existing observability environments can involve multiple tools and dedicated operational effort to maintain.
              </p>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <MessageSquare className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">Scattered Logs</h3>
              <p className="text-muted-foreground">
                Logs are spread across CloudWatch, Kubernetes, containers, and app services. No unified view of what's happening.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">How OpsNexAI Works</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            OpsNexAI combines pattern recognition, anomaly detection, and AI analysis to transform raw logs into actionable insights.
          </p>

          {/* Feature Image */}
          <div className="mb-12 rounded-lg overflow-hidden border border-border/50">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663368978606/GWgqcpimJSVMFDBDwVraz6/oaas-log-analysis-3aWfYXdtMfAXnGLUU8YYTd.webp"
              alt="OpsNexAI Log Analysis Workflow"
              className="w-full h-auto"
            />
          </div>

          {/* Core Features */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-6 border-border/50 bg-background/50">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">AI Log Summarization</h3>
                  <p className="text-sm text-muted-foreground">
                    Convert high-volume logs into short, readable incident summaries with context and severity.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Alert Noise Reduction</h3>
                  <p className="text-sm text-muted-foreground">
                    Group repeated errors into single incidents. Group repeated errors into reviewable incident context.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Root Cause Suggestions</h3>
                  <p className="text-sm text-muted-foreground">
                    AI-powered analysis with confidence levels, evidence, and suggested next steps.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Slack-First Workflow</h3>
                  <p className="text-sm text-muted-foreground">
                    Incident alerts, daily digests, and insights delivered directly to Slack. No context switching.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Daily Digest</h3>
                  <p className="text-sm text-muted-foreground">
                    Executive summary of incidents, trends, and recommended actions. Perfect for managers and founders.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">CloudWatch Integration</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect AWS CloudWatch logs through the available integration workflow.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Slack Integration Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Slack-First Incident Management</h2>

          <div className="rounded-lg overflow-hidden border border-border/50 mb-8">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663368978606/GWgqcpimJSVMFDBDwVraz6/oaas-slack-integration-a8c3RLdLWuJGqjUnXzyo3k.webp"
              alt="OpsNexAI Slack Integration"
              className="w-full h-auto"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 border-border/50 bg-background/50">
              <h3 className="font-semibold mb-2">Real-Time Alerts</h3>
              <p className="text-sm text-muted-foreground">
                Review incident notifications as they are emitted by the configured workflow. Severity levels can help with prioritization.
              </p>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <h3 className="font-semibold mb-2">Evidence-Based Insights</h3>
              <p className="text-sm text-muted-foreground">
                Each alert includes root cause suggestions backed by actual log patterns and metrics.
              </p>
            </Card>

            <Card className="p-6 border-border/50 bg-background/50">
              <h3 className="font-semibold mb-2">Actionable Next Steps</h3>
              <p className="text-sm text-muted-foreground">
                Clear recommendations on what to check first and how to resolve the issue.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Evaluation paths */}
      <section className="py-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">Start with the workflow that matters most</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            OpsNexAI can be evaluated around the traces, agent paths, and operational questions that are most important to your team.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Trace and evaluate", text: "Connect a representative LLM workflow and inspect prompts, model calls, tool use, quality, and cost context." },
              { title: "Operate agents", text: "Map multi-agent handoffs and execution paths so reliability issues have a clear place to start." },
              { title: "Discuss controls", text: "Review privacy, PII, guardrail, integration, and deployment questions with the OpsNexAI team." },
            ].map((path) => (
              <Card key={path.title} className="p-8 border-border/50 bg-background/50">
                <CheckCircle className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold mt-5 mb-2">{path.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{path.text}</p>
                <Button className="mt-6 w-full" variant="outline" onClick={() => setLocation("/contact")}>Talk to the team</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <OAASTestimonials />

      {/* CTA Section */}
      <section className="py-20 px-4 bg-accent/10 border-t border-accent/20">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Reduce Alert Noise?</h2>
          <p className="text-muted-foreground mb-8">
            Bring a production AI workflow or a multi-agent question. We can help you identify a practical starting point.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-background"
              onClick={() => setLocation("/contact")}
            >
              Talk to OpsNexAI <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setLocation("/integration-guides")}
            >
              View Setup Guides
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
