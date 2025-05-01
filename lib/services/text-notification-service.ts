import { useCallback } from "react";

export default class TextNotificationService {
    //hardcoded service in path for now
    private endpoint = "https://textnotifications-4802.twil.io/sendIncidentNotifications";
    async sendIncidentReportTexts(
      contacts: { name: string; phone: string }[],
      message: string,
      callback : (error: any) => any
    ): Promise<void> {
      const res = await fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contacts,              
          message,
        }),
      });
  
      if (!res.ok) {
        const text = await res.text();
        console.error("Failed to send texts:", text);
        throw new Error(text);
      }
    }
  }