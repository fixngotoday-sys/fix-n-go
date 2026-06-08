import nodemailer from "nodemailer";

export interface LeadEmailAttachment {
  filename: string;
  content: Buffer;
}

export interface LeadEmailOptions {
  date: string;
  name: string;
  phone: string;
  email?: string;
  area?: string;
  service?: string;
  notes?: string;
  preferredContact?: string;
  source: string;
  attachments?: LeadEmailAttachment[];
}

function getTransporter() {
  const pass = process.env["GMAIL_APP_PASSWORD"];
  if (!pass) throw new Error("GMAIL_APP_PASSWORD secret is not set");
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user: "fixngotoday@gmail.com", pass },
  });
}

export async function sendLeadEmail(opts: LeadEmailOptions): Promise<void> {
  const transporter = getTransporter();

  const attachments = (opts.attachments ?? []).map((a) => ({
    filename: a.filename,
    content: a.content,
  }));

  await transporter.sendMail({
    from: '"FIX N GO Leads" <fixngotoday@gmail.com>',
    to: "fixngotoday@gmail.com",
    replyTo: opts.email || undefined,
    subject: `New Lead: ${opts.name}${opts.area ? ` — ${opts.area}` : ""}`,
    html: buildHtml(opts),
    attachments,
  });
}

function field(label: string, value: string): string {
  if (!value || value === "—") return "";
  return `
    <div style="padding:14px 0;border-bottom:1px solid #e2e8f0">
      <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:4px">${label}</div>
      <div style="font-size:15px;color:#1e293b;word-break:break-word;line-height:1.4">${value}</div>
    </div>`;
}

function buildHtml(opts: LeadEmailOptions): string {
  const hasPhotos = opts.attachments && opts.attachments.length > 0;
  const photoNote = hasPhotos
    ? `<div style="margin-top:20px;padding:14px 16px;background:#eff6ff;border-radius:8px;border:1px solid #bfdbfe;font-size:14px;color:#1d4ed8">📷 <strong>${opts.attachments!.length} photo(s)</strong> attached to this email.</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-text-size-adjust:100%">
  <div style="max-width:520px;margin:0 auto;padding:20px 12px 48px">

    <!-- Card -->
    <div style="background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0">

      <!-- Header -->
      <div style="background:#1e3a5f;padding:20px 24px">
        <div style="font-size:20px;font-weight:900;color:#ffffff;letter-spacing:-0.5px">
          FIX N<span style="background:#22c55e;color:#fff;padding:1px 7px;border-radius:5px;margin:0 3px;font-size:18px">GO</span>
        </div>
        <div style="color:#93c5fd;font-size:11px;margin-top:5px;font-weight:600;letter-spacing:0.5px;text-transform:uppercase">New Lead Notification</div>
      </div>

      <!-- Body -->
      <div style="padding:20px 24px">

        <div style="font-size:18px;font-weight:800;color:#1e3a5f;margin-bottom:2px">New request from ${opts.name}</div>
        <div style="font-size:12px;color:#94a3b8;margin-bottom:20px">${opts.date} · Central Time</div>

        <!-- Stacked fields -->
        <div style="border-top:1px solid #e2e8f0">
          ${field("Name", opts.name)}
          ${field("Phone", opts.phone)}
          ${field("Email", opts.email ?? "")}
          ${field("Area / Neighborhood", opts.area ?? "")}
          ${field("Service Requested", opts.service ?? "")}
          ${field("Notes / Description", opts.notes ?? "")}
          ${field("Preferred Contact", opts.preferredContact ?? "")}
          ${field("Source", opts.source)}
        </div>

        ${photoNote}

        <!-- CTA -->
        <div style="margin-top:20px;padding:14px 16px;background:#f0fdf4;border-radius:8px;border:1px solid #bbf7d0">
          <div style="font-size:13px;color:#166534;line-height:1.6">
            <strong>Follow up:</strong> Call or text <a href="tel:${opts.phone.replace(/\D/g, "")}" style="color:#166534">${opts.phone}</a>${opts.email ? ` &nbsp;·&nbsp; Reply to this email to reach the customer directly.` : ""}
          </div>
        </div>

      </div>

      <!-- Footer -->
      <div style="padding:14px 24px;background:#f8fafc;border-top:1px solid #e2e8f0">
        <div style="font-size:11px;color:#94a3b8">FIX N GO Small Home Repairs &bull; Rochester, MN &bull; 507-580-5815</div>
      </div>

    </div>
  </div>
</body>
</html>`;
}
