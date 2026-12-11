import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const RECIPIENT = "info@bobtoncompliance.com";
const RESEND_GATEWAY_URL = "https://connector-gateway.lovable.dev/resend/emails";
const FROM_ADDRESS = "Bobton Compliance Solutions <info@bobtoncompliance.com>";
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitBucket = new Map<string, { count: number; resetAt: number }>();

const GENERIC_ERROR =
  "We could not submit your enquiry at this time. Please try again or email us directly at info@bobtoncompliance.com.";

const ENQUIRY_TYPES = [
  "Request a Product Demo",
  "Product Information",
  "Pricing Enquiry",
  "Compliance Services",
  "Partnership Opportunity",
  "General Enquiry",
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Full Name cannot be empty.").max(100),
  company: z.string().trim().min(1, "Company Name cannot be empty.").max(150),
  email: z.string().trim().email("Work Email must contain a valid email address.").max(255),
  mobile: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s\-()]{6,24}$/, "Please enter a valid mobile number."),
  country: z.string().trim().min(1, "Country cannot be empty.").max(100),
  industry: z.string().trim().min(1, "Industry must be selected.").max(120),
  enquiryType: z.enum(ENQUIRY_TYPES, { error: "Enquiry Type must be selected." }),
  message: z.string().trim().min(20, "Message must contain at least 20 characters.").max(2000),
  website: z.string().trim().max(500).optional(),
});

type Enquiry = z.infer<typeof schema>;

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return forwarded || realIp || "anonymous";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const current = rateLimitBucket.get(key);
  if (!current || current.resetAt <= now) {
    rateLimitBucket.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  current.count += 1;
  rateLimitBucket.set(key, current);
  return current.count > RATE_LIMIT_MAX_REQUESTS;
}

function formatSubmittedOn() {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "long",
    timeZone: "Asia/Dubai",
  }).format(new Date());
}

function detailRows(d: Enquiry): [string, string][] {
  return [
    ["Full Name", d.name],
    ["Company Name", d.company],
    ["Work Email", d.email],
    ["Mobile Number", d.mobile],
    ["Country", d.country],
    ["Industry", d.industry],
    ["Enquiry Type", d.enquiryType],
    ["Message", d.message],
  ];
}

function renderHtml(d: Enquiry, submittedOn: string) {
  const rowHtml = detailRows(d)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;background:#f5f7fb;border:1px solid #e6eaf2;font-weight:600;color:#1a2340;width:180px;vertical-align:top;">${esc(
          k,
        )}</td><td style="padding:10px 14px;border:1px solid #e6eaf2;color:#1a2340;white-space:pre-wrap;">${esc(
          v,
        )}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1a2340;">
  <table role="presentation" width="100%" style="max-width:640px;margin:0 auto;">
    <tr><td>
      <h1 style="font-size:20px;margin:0 0 6px;color:#1a2340;">New Contact Us Enquiry</h1>
      <p style="margin:0 0 18px;color:#556080;font-size:14px;">Received through the Bobton Compliance Solutions website on ${esc(
        submittedOn,
      )}.</p>
      <table role="presentation" width="100%" style="border-collapse:collapse;font-size:14px;">${rowHtml}</table>
    </td></tr>
  </table></body></html>`;
}

function renderText(d: Enquiry, submittedOn: string) {
  return `New Contact Us Enquiry

-----------------------------------

${detailRows(d)
  .map(([k, v]) => `${k}:\n${v}`)
  .join("\n\n")}

Submitted On:
${submittedOn}`;
}

function acknowledgementHtml(name: string) {
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1a2340;">
  <table role="presentation" width="100%" style="max-width:620px;margin:0 auto;font-size:14px;line-height:1.65;">
    <tr><td>
      <p>Dear ${esc(name)},</p>
      <p>Thank you for contacting Bobton Compliance Solutions.</p>
      <p>We have successfully received your enquiry.</p>
      <p>Our team will carefully review your message and respond as soon as possible.</p>
      <p>We appreciate your interest in Bobton360 and look forward to assisting you.</p>
      <p>Kind Regards,<br/>Bobton Compliance Solutions<br/>Dubai, United Arab Emirates<br/>www.bobtoncompliance.com</p>
    </td></tr>
  </table></body></html>`;
}

function acknowledgementText(name: string) {
  return `Dear ${name},

Thank you for contacting Bobton Compliance Solutions.

We have successfully received your enquiry.

Our team will carefully review your message and respond as soon as possible.

We appreciate your interest in Bobton360 and look forward to assisting you.

Kind Regards,

Bobton Compliance Solutions

Dubai, United Arab Emirates

www.bobtoncompliance.com`;
}

async function sendEmail(payload: Record<string, unknown>, lovableApiKey: string, resendApiKey: string) {
  const response = await fetch(RESEND_GATEWAY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableApiKey}`,
      "X-Connection-Api-Key": resendApiKey,
    },
    body: JSON.stringify(payload),
  });
  const bodyText = await response.text();
  return { ok: response.ok, status: response.status, bodyText };
}

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return Response.json({ error: "Invalid request body." }, { status: 400 });
        }
        const parsed = schema.safeParse(raw);
        if (!parsed.success) {
          return Response.json(
            {
              error: "Please check your inputs and try again.",
              fieldErrors: z.flattenError(parsed.error).fieldErrors,
            },
            { status: 400 },
          );
        }
        const data = parsed.data;

        if (data.website) {
          console.warn("[contact] Honeypot submission blocked");
          return Response.json({ ok: true });
        }

        const clientKey = getClientKey(request);
        if (isRateLimited(clientKey)) {
          console.warn(`[contact] Rate limit exceeded for ${clientKey}`);
          return Response.json({ ok: false, error: GENERIC_ERROR });
        }

        const lovableApiKey = process.env.LOVABLE_API_KEY;
        const resendApiKey = process.env.RESEND_API_KEY;
        if (!lovableApiKey || !resendApiKey) {
          console.error("[contact] Email service credentials are not configured");
          return Response.json({ ok: false, error: GENERIC_ERROR });
        }

        try {
          const submittedOn = formatSubmittedOn();
          const main = await sendEmail(
            {
              from: FROM_ADDRESS,
              to: [RECIPIENT],
              reply_to: data.email,
              subject: `New Website Enquiry – ${data.company} – ${data.enquiryType}`,
              html: renderHtml(data, submittedOn),
              text: renderText(data, submittedOn),
              headers: { "X-Entity-Ref-ID": `bobton-contact-${crypto.randomUUID()}` },
            },
            lovableApiKey,
            resendApiKey,
          );

          if (!main.ok) {
            console.error(`[contact] Resend gateway failed [${main.status}]: ${main.bodyText}`);
            return Response.json({ ok: false, error: GENERIC_ERROR });
          }

          const ack = await sendEmail(
            {
              from: FROM_ADDRESS,
              to: [data.email],
              reply_to: RECIPIENT,
              subject: "Thank You for Contacting Bobton Compliance Solutions",
              html: acknowledgementHtml(data.name),
              text: acknowledgementText(data.name),
              headers: { "X-Entity-Ref-ID": `bobton-contact-ack-${crypto.randomUUID()}` },
            },
            lovableApiKey,
            resendApiKey,
          );
          if (!ack.ok) {
            console.error(`[contact] Acknowledgement email failed [${ack.status}]: ${ack.bodyText}`);
          }

          return Response.json({ ok: true });
        } catch (err) {
          console.error("[contact] send failed", err);
          return Response.json({ ok: false, error: GENERIC_ERROR });
        }
      },
    },
  },
});
