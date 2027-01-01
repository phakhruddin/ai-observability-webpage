import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Capabilities", href: "/#capabilities" },
        { label: "How it works", href: "/#how-it-works" },
        { label: "Use cases", href: "/#use-cases" },
        { label: "Insights", href: "/#insights" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Insights portal", href: "/blog" },
        { label: "Integration guides", href: "/integration-guides" },
        { label: "Contact the team", href: "/contact" },
      ],
    },
    {
      title: "Platform",
      links: [
        { label: "Request an evaluation", href: "/free-trial" },
        { label: "Webhook integration", href: "/webhook-integration" },
        { label: "Slack integration", href: "/slack-integration" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-14">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <a href="/#top" className="text-lg font-bold text-foreground">OpsNexAI</a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              AI observability for reliable LLM applications and multi-agent systems.
            </p>
            <div className="mt-7 space-y-3">
              <a href="mailto:info@opsnexai.com" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-accent"><Mail className="h-4 w-4 text-accent" />info@opsnexai.com</a>
              <a href="tel:+14252986369" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-accent"><Phone className="h-4 w-4 text-accent" />(425) 298-6369</a>
              <span className="flex items-center gap-3 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-accent" />Seattle, Washington</span>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground">{section.title}</h3>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => <li key={link.label}><a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-accent">{link.label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border/70 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} OpsNexAI. Product information is subject to change.</p>
          <a href="/contact" className="text-accent hover:underline">Questions about the platform? Contact us.</a>
        </div>
      </div>
    </footer>
  );
}
