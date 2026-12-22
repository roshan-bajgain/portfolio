/** Validation shared by the form in the browser and the API route on the server. */
export type ContactFields = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const limits = { name: 100, email: 200, subject: 150, message: 5000 } as const;

export function readContactFields(source: Record<string, unknown>): ContactFields {
  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  return {
    name: text(source.name),
    email: text(source.email),
    // A line break here could be used to inject extra email headers.
    subject: text(source.subject).replace(/\s+/g, " "),
    message: text(source.message),
  };
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};

  if (fields.name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = "Enter an email address like name@example.com.";
  if (fields.subject.length < 3) errors.subject = "Enter a subject of at least 3 characters.";
  if (fields.message.length < 10) errors.message = "Write a message of at least 10 characters.";

  for (const key of Object.keys(limits) as (keyof ContactFields)[]) {
    if (fields[key].length > limits[key]) errors[key] = `Keep this under ${limits[key]} characters.`;
  }
  return errors;
}

/** Opens the visitor's own email app with the message filled in. */
export function mailtoLink(to: string, fields: ContactFields) {
  const body = `${fields.message}\n\n${fields.name}\n${fields.email}`;
  return `mailto:${to}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(body)}`;
}
