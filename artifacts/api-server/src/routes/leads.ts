import { Router, type IRouter } from "express";
import { z } from "zod";
import { appendLead } from "../lib/sheets.js";

const router: IRouter = Router();

const LeadSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  service: z.string().optional(),
  notes: z.string().optional(),
  preferredContact: z.string().optional(),
  source: z.enum(["Chat", "Form", "Text", "Call"]).default("Form"),
  updatesOptIn: z.boolean().optional(),
});

router.post("/leads", async (req, res) => {
  const parsed = LeadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid lead data", details: parsed.error.flatten() });
    return;
  }

  try {
    await appendLead(parsed.data);
    res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Failed to append lead to Google Sheets");
    res.status(500).json({ error: "Could not save lead" });
  }
});

export default router;
