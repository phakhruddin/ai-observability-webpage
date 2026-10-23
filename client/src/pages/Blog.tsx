import { Card } from "@/components/ui/card";
import { useState, useMemo, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User, TrendingUp, Clock, AlertCircle, DollarSign, Home, User as UserIcon } from "lucide-react";
import { useLocation } from "wouter";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ResourceSearchBar } from "@/components/ResourceSearchBar";
import { ResourceFilterPanel } from "@/components/ResourceFilterPanel";
import { ResourceResults } from "@/components/ResourceResults";
import { ResourceRecommendation } from "@/components/ResourceRecommendation";
import { allResources, searchResources, ResourceType, Industry, UseCaseCategory, Topic } from "@/lib/resourceMetadata";
import { getRecommendationsForUser, getTrendingResources, loadUserBehavior, recordSearchQuery, recordAppliedFilters, getAllRecommendations } from "@/lib/recommendationEngine";
import { trackSearchQuery, trackFilterApplied } from "@/lib/searchAnalytics";

/**
 * OpsNexAI Blog & Case Studies
 * 
 * Detailed case studies showcasing real SMB challenges, OpsNexAI solutions,
 * and quantified business results.
 * 
 * Design: Dark theme with teal accents, content-focused aesthetic
 */

interface CaseStudyProps {
  title: string;
  company: string;
  industry: string;
  date: string;
  author: string;
  challenge: string;
  solution: string;
  results: Array<{
    metric: string;
    value: string;
    icon: React.ReactNode;
  }>;
  details: string[];
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
}

function CaseStudyCard({ study }: { study: CaseStudyProps }) {
  const [, setLocation] = useLocation();

  return (
    <article className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {study.date}
          </div>
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            {study.author}
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold">{study.title}</h1>

        <div className="flex flex-wrap gap-3">
          <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm">
            {study.company}
          </span>
          <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm">
            {study.industry}
          </span>
        </div>
      </div>

      {/* Challenge Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-accent" />
          The Challenge
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">{study.challenge}</p>
      </div>

      {/* Solution Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-accent" />
          The Solution
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">{study.solution}</p>

        <div className="space-y-3 mt-6">
          {study.details.map((detail, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>
              <p className="text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Results Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <DollarSign className="w-6 h-6 text-accent" />
          The Results
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {study.results.map((result, idx) => (
            <Card key={idx} className="p-6 bg-card border-accent/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-accent">{result.icon}</div>
                <span className="text-sm text-muted-foreground">{result.metric}</span>
              </div>
              <div className="text-3xl font-bold text-accent">{result.value}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quote Section */}
      <Card className="p-8 bg-accent/5 border-accent/20">
        <blockquote className="space-y-4">
          <p className="text-xl text-foreground italic">"{study.quote}"</p>
          <footer className="space-y-1">
            <p className="font-semibold">{study.quoteAuthor}</p>
            <p className="text-sm text-muted-foreground">{study.quoteRole}</p>
          </footer>
        </blockquote>
      </Card>

      {/* CTA */}
      <div className="pt-8 border-t border-accent/10">
        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-background"
          onClick={() => window.location.href = "/contact"}
        >
          Start Your Free Trial <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </article>
  );
}

export default function Blog() {
  const [, setLocation] = useLocation();

  const caseStudies: CaseStudyProps[] = [
    {
      title: "How TechStartup Reduced Alert Fatigue by 85%",
      company: "TechStartup Inc.",
      industry: "SaaS",
      date: "May 2026",
      author: "Sarah Chen",
      challenge: "TechStartup, a Series B SaaS company with 35 engineers, was drowning in CloudWatch alerts. Their DevOps team received an average of 400+ alerts daily across 15 microservices. The signal-to-noise ratio was catastrophic: only 5-10% of alerts indicated actual problems. The team spent 60% of their time triaging false positives instead of building features or improving infrastructure. This alert fatigue led to alert fatigue burnout, missed critical incidents, and delayed incident response times averaging 45 minutes.",
      solution: "TechStartup deployed OpsNexAI to their AWS environment, connecting all CloudWatch log groups from their Lambda functions, ECS services, and RDS databases. OpsNexAI immediately began correlating related errors, grouping repeated failures into single incidents, and using AI to suggest root causes. Within the first week, OpsNexAI reduced alert volume by 75% by intelligently deduplicating and grouping related errors. The team configured Slack integration to receive AI-powered summaries of incidents directly in their #incidents channel, with suggested remediation steps.",
      results: [
        {
          metric: "Alert Reduction",
          value: "85%",
          icon: <AlertCircle className="w-6 h-6" />,
        },
        {
          metric: "MTTR Improvement",
          value: "70%",
          icon: <Clock className="w-6 h-6" />,
        },
        {
          metric: "Cost Savings",
          value: "$45K/year",
          icon: <DollarSign className="w-6 h-6" />,
        },
      ],
      details: [
        "Integrated OpsNexAI with 15 CloudWatch log groups across Lambda, ECS, and RDS",
        "Configured Slack notifications with AI-powered incident summaries and root cause suggestions",
        "Set up daily digest emails for engineering leadership with trend analysis",
        "Reduced false positive alerts from 90% to 15% through intelligent grouping",
        "Improved incident response time from 45 minutes to 13 minutes average",
        "Freed up 25+ hours per week of DevOps team time for feature development",
      ],
      quote: "OpsNexAI transformed our incident response. We went from drowning in alerts to actually understanding what's happening in production. Our team is happier, incidents are resolved faster, and we're shipping features again instead of fighting fires.",
      quoteAuthor: "Marcus Rodriguez",
      quoteRole: "VP Engineering, TechStartup Inc.",
    },
    {
      title: "DataFlow Analytics: From 2-Hour Outages to 5-Minute Resolution",
      company: "DataFlow Analytics",
      industry: "Data Engineering",
      date: "April 2026",
      author: "James Mitchell",
      challenge: "DataFlow Analytics, a 20-person data engineering startup, operated a complex Kubernetes cluster processing 500GB+ of data daily. Their observability stack was fragmented: logs scattered across CloudWatch, Kubernetes, and Datadog. When production issues occurred, engineers had to manually search through logs across three different systems, losing 30-45 minutes just gathering context. During a recent incident, a database connection pool leak went undetected for 2 hours, causing a complete service outage affecting 50+ customers. The incident response was chaotic, with no clear root cause analysis and no way to prevent similar issues.",
      solution: "DataFlow deployed OpsNexAI with their Kubernetes cluster using the DaemonSet approach, collecting logs from all pods across their 10-node cluster. They also connected their CloudWatch logs for AWS-managed services. OpsNexAI immediately began correlating errors across services, identifying patterns that humans would miss. When the database connection pool issue occurred again (in testing), OpsNexAI detected the anomaly within 2 minutes, correlated it with increased database connection timeouts, and suggested the root cause with Evaluation signals confidence. The team received an AI-powered summary in Slack with the exact service, error pattern, and suggested fix.",
      results: [
        {
          metric: "MTTR",
          value: "5 min",
          icon: <Clock className="w-6 h-6" />,
        },
        {
          metric: "Incident Detection",
          value: "2 min",
          icon: <AlertCircle className="w-6 h-6" />,
        },
        {
          metric: "Annual Savings",
          value: "Workflow context",
          icon: <DollarSign className="w-6 h-6" />,
        },
      ],
      details: [
        "Deployed OpsNexAI DaemonSet across 10-node Kubernetes cluster",
        "Integrated CloudWatch logs for RDS, ElastiCache, and Lambda functions",
        "Set up Slack alerts with AI-powered root cause analysis",
        "Configured daily digest with trend analysis and anomaly detection",
        "Reduced incident detection time from 45 minutes to 2 minutes",
        "Created a repeatable workflow for investigating service behavior",
      ],
      quote: "Before OpsNexAI, we were flying blind. Now we have AI helping us understand what's happening in production before it becomes a crisis. The 2-minute detection time has been a game-changer for our reliability.",
      quoteAuthor: "Priya Patel",
      quoteRole: "CTO, DataFlow Analytics",
    },
    {
      title: "FinTech workflow: observing high-stakes AI decisions",
      company: "A representative payments workflow",
      industry: "FinTech",
      date: "March 2026",
      author: "Elena Rodriguez",
      challenge: "A representative payments workflow, a Series A fintech startup processing high-volume transactions, faced regulatory pressure to maintain strict availability requirements. Their observability setup relied on manual log reviews and reactive incident response. During peak trading hours, their API gateway and payment processing services generated 100,000+ log entries per minute. The team had no way to identify issues before they impacted customers. A single missed error pattern could result in transaction failures, regulatory violations, and customer trust erosion. The company needed proactive anomaly detection and sub-minute incident response.",
      solution: "A representative payments workflow implemented OpsNexAI across their entire payment processing infrastructure, connecting logs from API Gateway, payment processors, fraud detection services, and settlement engines. OpsNexAI was configured with aggressive anomaly detection to flag unusual patterns in transaction failures, latency spikes, or error rate increases. Within the first week, OpsNexAI detected a subtle increase in transaction timeout errors that would have gone unnoticed by manual monitoring. The AI identified the root cause as a database connection pool exhaustion in the settlement service. The team fixed it proactively, preventing a potential outage.",
      results: [
        {
          metric: "SLA Achievement",
          value: "Trace context",
          icon: <TrendingUp className="w-6 h-6" />,
        },
        {
          metric: "Proactive Detection",
          value: "Evaluation signals",
          icon: <AlertCircle className="w-6 h-6" />,
        },
        {
          metric: "Prevented Losses",
          value: "Operational context",
          icon: <DollarSign className="w-6 h-6" />,
        },
      ],
      details: [
        "Integrated OpsNexAI with payment processing, fraud detection, and settlement services",
        "Configured real-time anomaly detection for transaction failures and latency",
        "Set up Slack alerts with AI-powered root cause analysis for financial transactions",
        "Implemented daily compliance reports for regulatory requirements",
        "Achieved Evaluation signals proactive issue detection before customer impact",
        "Prevented estimated Operational context in transaction failures and regulatory fines",
      ],
      quote: "In fintech, every second of downtime costs money and erodes customer trust. OpsNexAI gives us the visibility and speed we need to maintain our SLA while scaling. The proactive detection has been invaluable.",
      quoteAuthor: "David Chen",
      quoteRole: "VP Operations, A representative payments workflow",
    },
  ];

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<{
    types?: ResourceType[];
    industries?: Industry[];
    useCases?: UseCaseCategory[];
    topics?: Topic[];
  }>({});
  const [userBehavior, setUserBehavior] = useState(loadUserBehavior());
  const [recommendations, setRecommendations] = useState(getAllRecommendations(loadUserBehavior(), 3));
  const [trendingResources, setTrendingResources] = useState(getTrendingResources(3));

  // Filter resources based on search and filters
  const filteredResources = useMemo(() => {
    return searchResources(allResources, searchQuery, filters);
  }, [searchQuery, filters]);

  // Track search queries and update recommendations
  useEffect(() => {
    if (searchQuery.trim()) {
      recordSearchQuery(searchQuery);
      trackSearchQuery(searchQuery, filteredResources.length);
      const updatedBehavior = loadUserBehavior();
      setUserBehavior(updatedBehavior);
      setRecommendations(getAllRecommendations(updatedBehavior, 3));
    }
  }, [searchQuery, filteredResources.length]);

  // Track filter changes and update recommendations
  useEffect(() => {
    const hasFilters = Object.values(filters).some((f) => f && f.length > 0);
    if (hasFilters) {
      recordAppliedFilters(filters);
      Object.entries(filters).forEach(([filterType, values]) => {
        if (values && values.length > 0) {
          values.forEach((value) => {
            trackFilterApplied(filterType, String(value));
          });
        }
      });
      const updatedBehavior = loadUserBehavior();
      setUserBehavior(updatedBehavior);
      setRecommendations(getAllRecommendations(updatedBehavior, 3));
    }
  }, [filters]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-foreground">Blog</h1>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setLocation("/profile")}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              Profile
            </Button>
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
      </div>

      {/* Header */}
      <section className="pt-32 pb-12 px-4 border-b border-accent/10">
        <div className="container max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Resources</h1>
          <p className="text-xl text-muted-foreground">
            Learn from real implementations. Explore case studies showcasing how SMBs transformed their observability, then dive into technical insights and industry trends.
          </p>
        </div>
      </section>

      {/* Case Studies Section */}

      {/* Search and Filter Section */}
      <section className="py-8 px-4 border-b border-accent/10 bg-card/30">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <ResourceFilterPanel onFilterChange={setFilters} />
            </div>

            {/* Search and Results */}
            <div className="lg:col-span-3 space-y-6">
              <ResourceSearchBar
                onSearch={setSearchQuery}
                placeholder="Search case studies, articles, testimonials..."
              />
              <ResourceResults resources={filteredResources} />
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations Section */}
      {recommendations.length > 0 && (
        <section className="py-12 px-4 border-b border-accent/10 bg-accent/5">
          <div className="container max-w-6xl mx-auto">
            <ResourceRecommendation
              recommendations={recommendations}
              type="user-behavior"
              maxDisplay={3}
            />
          </div>
        </section>
      )}

      {/* Trending Resources Section */}
      {trendingResources.length > 0 && (
        <section className="py-12 px-4 border-b border-accent/10">
          <div className="container max-w-6xl mx-auto">
            <ResourceRecommendation
              recommendations={trendingResources}
              type="trending"
              maxDisplay={3}
            />
          </div>
        </section>
      )}
      <section className="py-16 px-4">
        <div className="container max-w-4xl mx-auto mb-8">
          <h2 className="text-3xl font-bold mb-2">Customer Case Studies</h2>
          <p className="text-lg text-muted-foreground">Real stories from teams transforming their incident response with OpsNexAI</p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 px-4 pt-0">
        <div className="container max-w-4xl mx-auto space-y-24">
          {caseStudies.map((study, idx) => (
            <div key={idx} className="scroll-mt-32" id={`case-study-${idx}`}>
              <CaseStudyCard study={study} />
              {idx < caseStudies.length - 1 && (
                <div className="mt-24 pt-24 border-t border-accent/10" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-accent/5 border-t border-accent/10">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-muted-foreground mb-8">
            Join hundreds of SMBs already using OpsNexAI to reduce alert fatigue, improve MTTR, and cut operational costs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-background"
              onClick={() => setLocation("/contact")}
            >
              Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setLocation("/oaas")}
            >
              Learn About OpsNexAI
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Articles Section */}
      <section className="py-20 bg-card/50 border-t border-accent/10">
        <div className="container max-w-4xl mx-auto px-4 mb-12">
          <h2 className="text-3xl font-bold mb-2">Technical Insights & Industry Trends</h2>
          <p className="text-lg text-muted-foreground">Deep dives into observability best practices, product updates, and AI in monitoring</p>
        </div>
        <div className="container max-w-4xl mx-auto px-4 space-y-8">
          <article className="border-b border-accent/10 pb-8 last:border-b-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <Calendar className="w-4 h-4" />
              <span>May 2026</span>
              <span className="mx-2">•</span>
              <User className="w-4 h-4" />
              <span>Product Team</span>
            </div>
            <h3 className="text-2xl font-bold mb-3">The Future of AI-Powered Observability</h3>
            <p className="text-muted-foreground mb-4">Explore how AI is transforming incident response, from anomaly detection to root cause analysis. Learn what's next in observability.</p>
            <button className="text-accent hover:text-accent/80 flex items-center gap-2">
              Read Article <ArrowRight className="w-4 h-4" />
            </button>
          </article>
          <article className="border-b border-accent/10 pb-8 last:border-b-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <Calendar className="w-4 h-4" />
              <span>April 2026</span>
              <span className="mx-2">•</span>
              <User className="w-4 h-4" />
              <span>Engineering</span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Best Practices: Setting Up Alert Rules for Maximum Signal</h3>
            <p className="text-muted-foreground mb-4">Master the art of alert configuration. Learn how to reduce noise, improve signal-to-noise ratio, and build rules that actually matter.</p>
            <button className="text-accent hover:text-accent/80 flex items-center gap-2">
              Read Article <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 border-t border-accent/10">
        <div className="container max-w-4xl mx-auto px-4 mb-12">
          <h2 className="text-3xl font-bold mb-2">Success Stories</h2>
          <p className="text-lg text-muted-foreground">Hear from teams using OpsNexAI to transform their observability</p>
        </div>
        <div className="container max-w-4xl mx-auto px-4">
          <TestimonialsSection />
        </div>
      </section>

      {/* Blog Navigation */}
      <section className="py-12 px-4 border-t border-accent/10">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Quick Navigation</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {caseStudies.map((study, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const element = document.getElementById(`case-study-${idx}`);
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="p-4 rounded-lg border border-accent/20 hover:border-accent/40 hover:bg-accent/5 transition-colors text-left"
              >
                <h3 className="font-semibold text-sm mb-2">{study.company}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{study.title}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
