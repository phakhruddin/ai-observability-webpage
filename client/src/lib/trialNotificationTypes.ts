/**
 * Trial Notification Types and Utilities
 * Manages trial expiration reminders and notification scheduling
 */

export interface TrialNotification {
  id: string;
  userId: string;
  type: 'day_3_reminder' | 'day_7_reminder' | 'day_13_reminder' | 'expiration_warning';
  email: string;
  trialStartDate: Date;
  scheduledDate: Date;
  sentDate?: Date;
  status: 'pending' | 'sent' | 'failed';
  retryCount: number;
  message: string;
}

export interface TrialStatus {
  email: string;
  startDate: Date;
  endDate: Date;
  daysRemaining: number;
  isExpired: boolean;
  notificationsSent: TrialNotification[];
}

export interface NotificationTemplate {
  subject: string;
  title: string;
  headline: string;
  body: string;
  cta: {
    text: string;
    url: string;
  };
  features: string[];
}

/**
 * Calculate days remaining in trial
 */
export function calculateDaysRemaining(startDate: Date, trialDays: number = 14): number {
  const now = new Date();
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + trialDays);
  
  const diffTime = endDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return Math.max(0, diffDays);
}

/**
 * Determine which reminder should be sent based on trial progress
 */
export function getScheduledReminders(startDate: Date, trialDays: number = 14): TrialNotification[] {
  const reminders: TrialNotification[] = [];
  const daysRemaining = calculateDaysRemaining(startDate, trialDays);
  
  // Day 3 reminder
  if (daysRemaining <= 11 && daysRemaining > 10) {
    reminders.push({
      id: `day_3_${Date.now()}`,
      userId: '',
      type: 'day_3_reminder',
      email: '',
      trialStartDate: startDate,
      scheduledDate: new Date(startDate.getTime() + 3 * 24 * 60 * 60 * 1000),
      status: 'pending',
      retryCount: 0,
      message: 'Your trial is 3 days in. Explore more features!',
    });
  }
  
  // Day 7 reminder
  if (daysRemaining <= 7 && daysRemaining > 6) {
    reminders.push({
      id: `day_7_${Date.now()}`,
      userId: '',
      type: 'day_7_reminder',
      email: '',
      trialStartDate: startDate,
      scheduledDate: new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000),
      status: 'pending',
      retryCount: 0,
      message: 'Halfway through your evaluation. Review the workflows and signals available to your team.',
    });
  }
  
  // Day 13 reminder (1 day before expiration)
  if (daysRemaining <= 1 && daysRemaining > 0) {
    reminders.push({
      id: `day_13_${Date.now()}`,
      userId: '',
      type: 'day_13_reminder',
      email: '',
      trialStartDate: startDate,
      scheduledDate: new Date(startDate.getTime() + 13 * 24 * 60 * 60 * 1000),
      status: 'pending',
      retryCount: 0,
      message: 'Your trial expires tomorrow! Upgrade now to keep using OpsNexAI.',
    });
  }
  
  return reminders;
}

/**
 * Get notification template based on reminder type
 */
export function getNotificationTemplate(type: TrialNotification['type']): NotificationTemplate {
  const templates: Record<TrialNotification['type'], NotificationTemplate> = {
    day_3_reminder: {
      subject: 'Your OpsNexAI Trial is Underway - Explore More Features',
      title: 'Day 3 of Your Trial',
      headline: 'You\'re off to a great start!',
      body: 'You\'ve been using OpsNexAI for 3 days. Discover advanced features like custom alert rules, webhook integrations, and real-time monitoring to maximize your trial experience.',
      cta: {
        text: 'Explore Advanced Features',
        url: '/dashboard',
      },
      features: ['Custom Alert Rules', 'Webhook Integrations', 'Real-time Monitoring', 'Team Collaboration'],
    },
    day_7_reminder: {
      subject: 'OpsNexAI Evaluation Check-in',
      title: 'Evaluation Check-in',
      headline: 'Review your workflow context',
      body: 'Use the evaluation dashboard to organize usage context, integration paths, and operational questions for discussion with the OpsNexAI team.',
      cta: {
        text: 'View Usage Details',
        url: '/dashboard',
      },
      features: ['Usage Analytics', 'Integration Status', 'Performance Metrics', 'Recommendation Insights'],
    },
    day_13_reminder: {
      subject: 'OpsNexAI Evaluation Next Steps',
      title: 'Evaluation next steps',
      headline: 'Ready to discuss next steps?',
      body: 'Contact the OpsNexAI team to review available workflows, integrations, controls, and evaluation scope.',
      cta: {
        text: 'Contact the team',
        url: '/contact',
      },
      features: ['Alert Workflows', 'Support Options', 'Advanced Analytics', 'Custom Integrations'],
    },
    expiration_warning: {
      subject: 'OpsNexAI Evaluation Follow-up',
      title: 'Evaluation follow-up',
      headline: 'Continue the conversation',
      body: 'Contact the OpsNexAI team to discuss the next step for your workflows and operational questions.',
      cta: {
        text: 'Contact the team',
        url: '/contact',
      },
      features: ['Monitoring Workflows', 'Relevant Feature Access', 'Support Options', 'Evaluation Guidance'],
    },
  };
  
  return templates[type];
}

/**
 * Generate notification history for display
 */
export function generateNotificationHistory(startDate: Date): TrialNotification[] {
  const history: TrialNotification[] = [];
  const daysRemaining = calculateDaysRemaining(startDate);
  
  // Simulate sent notifications based on trial progress
  if (daysRemaining < 11) {
    history.push({
      id: 'notif_1',
      userId: 'user_1',
      type: 'day_3_reminder',
      email: 'user@example.com',
      trialStartDate: startDate,
      scheduledDate: new Date(startDate.getTime() + 3 * 24 * 60 * 60 * 1000),
      sentDate: new Date(startDate.getTime() + 3 * 24 * 60 * 60 * 1000),
      status: 'sent',
      retryCount: 0,
      message: 'Your trial is 3 days in. Explore more features!',
    });
  }
  
  if (daysRemaining < 7) {
    history.push({
      id: 'notif_2',
      userId: 'user_1',
      type: 'day_7_reminder',
      email: 'user@example.com',
      trialStartDate: startDate,
      scheduledDate: new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000),
      sentDate: new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000),
      status: 'sent',
      retryCount: 0,
      message: 'Halfway through your evaluation. Review the workflows and signals available to your team.',
    });
  }
  
  return history;
}
