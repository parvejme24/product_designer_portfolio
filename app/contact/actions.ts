"use server";

export type ContactField = "name" | "email" | "projectType" | "budget" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  /** Bumped on every submit so the client can re-open the alert for repeat results. */
  submittedAt?: number;
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, key: string, max = 200): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (field(formData, "website")) {
    return { status: "success", submittedAt: Date.now() };
  }

  const values = {
    name: field(formData, "name"),
    email: field(formData, "email"),
    company: field(formData, "company"),
    projectType: field(formData, "projectType"),
    budget: field(formData, "budget"),
    timeline: field(formData, "timeline"),
    message: field(formData, "message", 4000),
  };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please tell me your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.projectType) errors.projectType = "Pick the kind of project.";
  if (!values.budget) errors.budget = "Pick a rough budget range.";
  if (values.message.length < 20)
    errors.message = "A couple of sentences about the project, please (20+ characters).";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      submittedAt: Date.now(),
      message: "A few fields need another look before this can be sent.",
      errors,
      values,
    };
  }

  // TODO: deliver the enquiry (e.g. Resend, Postmark, or a CRM webhook).
  // Until a provider is wired up, submissions are only logged on the server.
  console.info("[contact] new enquiry", values);

  return { status: "success", submittedAt: Date.now() };
}
