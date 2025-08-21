import { Analytics } from 'google-analytics';

export class AnalyticsService {
  private analytics: Analytics;

  constructor() {
    this.analytics = new Analytics();
  }

  trackEvent(event: string, data: object) {
    try {
      this.analytics.track(event, data);
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  }

  trackPageView(url: string) {
    try {
      this.analytics.pageview(url);
    } catch (error) {
      console.error('Error tracking page view:', error);
    }
  }
}
