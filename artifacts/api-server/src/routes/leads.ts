import { Router, type IRouter } from "express";
import { z } from "zod";
import multer from "multer";
import {
  appendLead,
  findExistingLeadRow,
  appendNoteToExistingLead,
} from "../lib/sheets.js";
import { sendLeadEmail } from "../lib/email.js";

const router: IRouter = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 5 },
});

const LeadSchema = z.object({
  name: z.string().min(1),
  phone: z.string().optional().default(""),
  email: z.union([z.string().email(), z.literal("")]).optional(),
  area: z.string().optional(),
  service: z.string().optional(),
  notes: z.string().optional(),
  preferredContact: z.string().optional(),
  source: z.enum(["Chat", "Form", "Text", "Call"]).default("Form"),
  updatesOptIn: z
    .preprocess((v) => v === "true" || v === true, z.boolean())
    .optional(),
});

router.post("/leads", upload.array("photos", 5), async (req, res) => {
  const parsed = LeadSchema.safeParse(req.body);
  if (!parsed.success) {
    res
      .status(400)
      .json({ error: "Invalid lead data", details: parsed.error.flatten() });
    return;
  }

  const { phone, service, notes } = parsed.data;

  // ── 1. Save to Google Sheets (required) ──────────────────────────────────
  try {
    if (phone) {
      const existingRow = await findExistingLeadRow(phone);
      if (existingRow !== null) {
        const followUp =
          [service, notes].filter(Boolean).join(" | ") || "Re-inquiry";
        await appendNoteToExistingLead(existingRow, followUp);
        res.json({ ok: true, repeat: true });
        return;
      }
    }
    await appendLead(parsed.data);
  } catch (err) {
    req.log.error({ err }, "Failed to save lead to Google Sheets");
    res.status(500).json({ error: "Could not save lead" });
    return;
  }

  // ── 2. Send email notification (best-effort, never blocks the response) ──
  const date = new Date().toLocaleString("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "short",
    timeStyle: "short",
  });

  const files = (req.files as Express.Multer.File[] | undefined) ?? [];
  const attachments = files.map((f) => ({
    filename: f.originalname,
    content: f.buffer.toString("base64"),
  }));

  sendLeadEmail({
    date,
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    area: parsed.data.area,
    service: parsed.data.service,
    notes: parsed.data.notes,
    preferredContact: parsed.data.preferredContact,
    source: parsed.data.source,
    attachments,
  }).catch((emailErr) => {
    req.log.error({ err: emailErr }, "Lead email notification failed (lead already saved to Sheets)");
  });

  res.json({ ok: true });
});

export default router;
