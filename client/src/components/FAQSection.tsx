import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "What is OpsNexAI?",
    answer: "OpsNexAI is an AI observability platform for tracing, evaluating, and operating LLM applications and multi-agent systems. It helps teams connect behavior, quality, cost, performance, and safety signals around the same execution context.",
  },
  {
    id: "2",
    question: "What can I observe?",
    answer: "Teams can use trace-level views to understand model calls, prompts, retrieval, tool calls, agent handoffs, latency, errors, and cost signals. The exact data captured depends on the instrumentation and integrations used.",
  },
  {
    id: "3",
    question: "Does OpsNexAI support multi-agent systems?",
    answer: "The product is designed to make multi-agent execution easier to inspect, including agent handoffs, tool interactions, context, and decision paths.",
  },
  {
    id: "4",
    question: "How does OpsNexAI approach privacy?",
    answer: "OpsNexAI includes privacy and PII controls so teams can choose how sensitive fields are handled in traces and evaluations. Contact the team to discuss the controls relevant to your environment.",
  },
  {
    id: "5",
    question: "How do I get started?",
    answer: "Start with the contact form to discuss your application, instrumentation needs, and the workflows you want to understand. The team can then point you to the most relevant integration path.",
  },
];

export function FAQSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {faqItems.map((item) => (
        <div key={item.id} className="overflow-hidden rounded-lg border border-border bg-card">
          <button onClick={() => setExpandedId(expandedId === item.id ? null : item.id)} className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-accent/5">
            <h3 className="pr-4 font-semibold text-foreground">{item.question}</h3>
            <ChevronDown className={`h-5 w-5 shrink-0 text-accent transition-transform ${expandedId === item.id ? "rotate-180" : ""}`} />
          </button>
          {expandedId === item.id && <div className="border-t border-border bg-background/50 px-6 py-4"><p className="leading-relaxed text-muted-foreground">{item.answer}</p></div>}
        </div>
      ))}
    </div>
  );
}
