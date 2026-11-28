// FR-029 — a workshop request is an email the visitor writes in their own email app.
// Pure: builds the mailto link; nothing is sent or stored by the app.

export interface WorkshopRequest {
  org: string;
  city: string;
  country: string;
  package: string;
  people: string;
  name: string;
  message: string;
}

export interface RequestLabels {
  org: string;
  city: string;
  package: string;
  people: string;
  name: string;
}

export function mailtoLink(to: string, subject: string, body = ""): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function requestMail(to: string, subject: string, labels: RequestLabels, r: WorkshopRequest): string {
  const lines = [
    `${labels.org}: ${r.org.trim()}`,
    `${labels.city}: ${r.city.trim()} (${r.country})`,
    `${labels.package}: ${r.package}`,
    `${labels.people}: ${r.people.trim()}`,
    `${labels.name}: ${r.name.trim()}`,
  ];
  if (r.message.trim()) lines.push("", r.message.trim());
  return mailtoLink(to, `${subject}: ${r.org.trim()}`, lines.join("\n"));
}
