import { ReplitConnectors } from "@replit/connectors-sdk";

export interface LeadEmailAttachment {
  filename: string;
  content: string; // base64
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

export async function sendLeadEmail(opts: LeadEmailOptions): Promise<void> {
  const connectors = new ReplitConnectors();

  const body: Record<string, unknown> = {
    from: "FIX N GO Leads <onboarding@resend.dev>",
    to: "fixngotoday@gmail.com",
    reply_to: opts.email || undefined,
    subject: `New Lead: ${opts.name}${opts.area ? ` — ${opts.area}` : ""}`,
    html: buildHtml(opts),
  };

  if (opts.attachments && opts.attachments.length > 0) {
    body.attachments = opts.attachments;
  }

  const res = await connectors.proxy("resend", "/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Resend API error ${res.status}: ${text}`);
  }
}

function row(label: string, value: string): string {
  if (!value) return "";
  return `
    <tr>
      <td style="padding:10px 14px;font-weight:700;color:#1e3a5f;width:170px;vertical-align:top;font-size:13px;background:#f8fafc;border-bottom:1px solid #e2e8f0">${label}</td>
      <td style="padding:10px 14px;color:#334155;font-size:13px;border-bottom:1px solid #e2e8f0;word-break:break-word">${value}</td>
    </tr>`;
}

function buildHtml(opts: LeadEmailOptions): string {
  const photoNote =
    opts.attachments && opts.attachments.length > 0
      ? `<p style="margin:20px 0 0;font-size:13px;color:#475569">📷 <strong>${opts.attachments.length} photo(s)</strong> are attached to this email.</p>`
      : `<p style="margin:20px 0 0;font-size:13px;color:#94a3b8">No photos were uploaded with this request.</p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <div style="max-width:580px;margin:32px auto 48px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 4px 24px rgba(0,0,0,0.07)">

    <div style="background:#1e3a5f;padding:28px 32px">
      <div style="font-size:22px;font-weight:900;color:#fff;letter-spacing:-0.5px">
        FIX N<span style="background:#22c55e;color:#fff;padding:1px 8px;border-radius:6px;margin:0 4px;font-size:20px">GO</span>
      </div>
      <div style="color:#93c5fd;font-size:12px;margin-top:6px;font-weight:600;letter-spacing:0.5px;text-transform:uppercase">New Lead Notification</div>
    </div>

    <div style="padding:28px 32px 8px">
      <h2 style="margin:0 0 4px;font-size:20px;color:#1e3a5f;font-weight:800">New request from ${opts.name}</h2>
      <p style="margin:0 0 20px;font-size:13px;color:#64748b">Received ${opts.date} (Central Time)</p>

      <table style="width:100%;border-collapse:collapse;border-radius:8px;overflow:hidden;border:1px solid #e2e8f0">
        <tbody>
          ${row("Name", opts.name)}
          ${row("Phone", opts.phone)}
          ${row("Email", opts.email ?? "—")}
          ${row("Area / Neighborhood", opts.area ?? "—")}
          ${row("Service Requested", opts.service ?? "—")}
          ${row("Notes / Description", opts.notes ?? "—")}
          ${row("Preferred Contact", opts.preferredContact ?? "—")}
          ${row("Source", opts.source)}
        </tbody>
      </table>

      ${photoNote}

      <div style="margin:24px 0 0;padding:16px;background:#f0fdf4;border-radius:8px;border:1px solid #bbf7d0">
        <p style="margin:0;font-size:13px;color:#166534;line-height:1.5">
          <strong>Quick reply:</strong> Call or text ${opts.phone} to follow up.
          ${opts.email ? `You can also reply to this email to reach ${opts.email}.` : ""}
        </p>
      </div>
    </div>

    <div style="padding:20px 32px;border-top:1px solid #e2e8f0;margin-top:28px">
      <p style="margin:0;font-size:11px;color:#94a3b8">FIX N GO Small Home Repairs &bull; Rochester, MN &bull; 507-580-5815 &bull; fixngotoday@gmail.com</p>
    </div>

  </div>
</body>
</html>`;
}
