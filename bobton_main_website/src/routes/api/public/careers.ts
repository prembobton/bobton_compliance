import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const RECIPIENT = "careers@bobtoncompliance.com";
const RESEND_GATEWAY_URL = "https://connector-gateway.lovable.dev/resend/emails";
const FROM_ADDRESS = "Bobton Compliance Solutions <info@bobtoncompliance.com>";
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = [".pdf", ".doc", ".docx"];
const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "",
];
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitBucket = new Map<string, { count: number; resetAt: number }>();

const GENERIC_ERROR =
  "We could not submit your application at this time. Please try again or email us directly at careers@bobtoncompliance.com.";

const schema = z.object({
  name: z.string().trim().min(1, "Full Name is required.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  mobile: z.string().trim().min(1, "Mobile Number is required.").max(30),
  location: z.string().trim().max(150).optional().default(""),
  position: z.string().trim().min(1, "Please select the position you are applying for.").max(150),
  experience: z.string().trim().min(1, "Years of Experience is required.").max(60),
  company: z.string().trim().max(150).optional().default(""),
  notice: z.string().trim().max(100).optional().default(""),
  linkedin: z.string().trim().max(300).optional().default(""),
  message: z.string().trim().max(3000).optional().default(""),
  website: z.string().trim().max(500).optional().default(""),
});

type Application = z.infer<typeof schema>;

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

function toBase64(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function detailRows(d: Application): [string, string][] {
  return [
    ["Name", d.name],
    ["Email", d.email],
    ["Mobile", d.mobile],
    ["Current Location", d.location || "—"],
    ["Position Applied", d.position],
    ["Years of Experience", d.experience],
    ["Current Company", d.company || "—"],
    ["Notice Period", d.notice || "—"],
    ["LinkedIn", d.linkedin || "—"],
    ["Cover Message", d.message || "—"],
  ];
}

function renderHtml(d: Application) {
  const rowHtml = detailRows(d)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;background:#f5f7fb;border:1px solid #e6eaf2;font-weight:600;color:#1a2340;width:190px;vertical-align:top;">${esc(
          k,
        )}</td><td style="padding:10px 14px;border:1px solid #e6eaf2;color:#1a2340;white-space:pre-wrap;">${esc(
          v,
        )}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1a2340;">
  <table role="presentation" width="100%" style="max-width:660px;margin:0 auto;">
    <tr><td>
      <h1 style="font-size:20px;margin:0 0 6px;">Applicant Details</h1>
      <p style="margin:0 0 18px;color:#556080;font-size:14px;">New career application received through the Bobton Compliance Solutions website. The resume is attached.</p>
      <table role="presentation" width="100%" style="border-collapse:collapse;font-size:14px;">${rowHtml}</table>
    </td></tr>
  </table></body></html>`;
}

function renderText(d: Application) {
  return `Applicant Details\n\n${detailRows(d)
    .map(([k, v]) => `${k}:\n${v}`)
    .join("\n\n")}`;
}

function acknowledgementHtml(name: string) {
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1a2340;">
  <table role="presentation" width="100%" style="max-width:620px;margin:0 auto;font-size:14px;line-height:1.65;">
    <tr><td>
      <p>Dear ${esc(name)},</p>
      <p>Thank you for applying to Bobton Compliance Solutions.</p>
      <p>We have successfully received your application.</p>
      <p>Our recruitment team will review your profile.</p>
      <p>If your qualifications match our requirements, we will contact you regarding the next stages.</p>
      <p>Thank you for your interest in joining our growing team.</p>
      <p>Regards,<br/>Bobton Compliance Solutions</p>
    </td></tr>
  </table></body></html>`;
}

function acknowledgementText(name: string) {
  return `Dear ${name},

Thank you for applying to Bobton Compliance Solutions.

We have successfully received your application.

Our recruitment team will review your profile.

If your qualifications match our requirements, we will contact you regarding the next stages.

Thank you for your interest in joining our growing team.

Regards,

Bobton Compliance Solutions`;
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

export const Route = createFileRoute("/api/public/careers")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let form: FormData;
        try {
          form = await request.formData();
        } catch {
          return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
        }

        const raw = Object.fromEntries(
          Array.from(form.entries()).filter(([, v]) => typeof v === "string"),
        );
        const parsed = schema.safeParse(raw);
        if (!parsed.success) {
          return Response.json(
            {
              ok: false,
              error: "Please check your inputs and try again.",
              fieldErrors: z.flattenError(parsed.error).fieldErrors,
            },
            { status: 400 },
          );
        }
        const data = parsed.data;

        // Honeypot
        if (data.website) {
          console.warn("[careers] Honeypot submission blocked");
          return Response.json({ ok: true });
        }

        const resume = form.get("resume");
        if (!(resume instanceof File) || resume.size === 0) {
          return Response.json(
            { ok: false, error: "Please upload your resume.", fieldErrors: { resume: ["Please upload your resume."] } },
            { status: 400 },
          );
        }
        const lowerName = resume.name.toLowerCase();
        if (!ALLOWED_EXT.some((ext) => lowerName.endsWith(ext)) || !ALLOWED_TYPES.includes(resume.type)) {
          return Response.json(
            {
              ok: false,
              error: "Resume must be a PDF, DOC or DOCX file.",
              fieldErrors: { resume: ["Resume must be a PDF, DOC or DOCX file."] },
            },
            { status: 400 },
          );
        }
        if (resume.size > MAX_RESUME_BYTES) {
          return Response.json(
            {
              ok: false,
              error: "Resume must be 5 MB or smaller.",
              fieldErrors: { resume: ["Resume must be 5 MB or smaller."] },
            },
            { status: 400 },
          );
        }

        const clientKey = getClientKey(request);
        if (isRateLimited(clientKey)) {
          console.warn(`[careers] Rate limit exceeded for ${clientKey}`);
          return Response.json({ ok: false, error: GENERIC_ERROR });
        }

        const lovableApiKey = process.env.LOVABLE_API_KEY;
        const resendApiKey = process.env.RESEND_API_KEY;
        if (!lovableApiKey || !resendApiKey) {
          console.error("[careers] Email service credentials are not configured");
          return Response.json({ ok: false, error: GENERIC_ERROR });
        }

        try {
          const attachment = {
            filename: resume.name,
            content: toBase64(await resume.arrayBuffer()),
          };

          const main = await sendEmail(
            {
              from: FROM_ADDRESS,
              to: [RECIPIENT],
              reply_to: data.email,
              subject: `New Career Application – ${data.position} – ${data.name}`,
              html: renderHtml(data),
              text: renderText(data),
              attachments: [attachment],
              headers: { "X-Entity-Ref-ID": `bobton-careers-${crypto.randomUUID()}` },
            },
            lovableApiKey,
            resendApiKey,
          );

          if (!main.ok) {
            console.error(`[careers] Resend gateway failed [${main.status}]: ${main.bodyText}`);
            return Response.json({ ok: false, error: GENERIC_ERROR });
          }

          const ack = await sendEmail(
            {
              from: FROM_ADDRESS,
              to: [data.email],
              reply_to: RECIPIENT,
              subject: "Thank You for Your Application",
              html: acknowledgementHtml(data.name),
              text: acknowledgementText(data.name),
              headers: { "X-Entity-Ref-ID": `bobton-careers-ack-${crypto.randomUUID()}` },
            },
            lovableApiKey,
            resendApiKey,
          );
          if (!ack.ok) {
            console.error(`[careers] Acknowledgement email failed [${ack.status}]: ${ack.bodyText}`);
          }

          return Response.json({ ok: true });
        } catch (err) {
          console.error("[careers] send failed", err);
          return Response.json({ ok: false, error: GENERIC_ERROR });
        }
      },
    },
  },
});
