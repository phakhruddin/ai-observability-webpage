import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCircle2 } from "lucide-react";
import { trackNotificationView } from "@/lib/notificationAnalytics";

interface TrialNotificationManagerProps {
  email: string;
  trialStartDate: Date;
  trialDays?: number;
}

export function TrialNotificationManager({ email }: TrialNotificationManagerProps) {
  useEffect(() => {
    trackNotificationView("evaluation_status");
  }, []);

  return (
    <Card className="border-accent/20 bg-card">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-accent" />
            <div>
              <CardTitle>Evaluation status</CardTitle>
              <CardDescription>{email}</CardDescription>
            </div>
          </div>
          <Badge variant="outline" className="gap-2 whitespace-nowrap">
            <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
            Ready to discuss
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">
          Review the workflow scope, integrations, and controls that are most relevant to your evaluation with the OpsNexAI team.
        </p>
      </CardContent>
    </Card>
  );
}
