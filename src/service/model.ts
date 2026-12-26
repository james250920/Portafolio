export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  // Honeypot: hidden from people, filled in by bots
  website: string;
}
