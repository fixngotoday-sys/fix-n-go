import { ReplitConnectors } from "@replit/connectors-sdk";

export const SHEET_ID_ENV = "LEADS_SHEET_ID";

export const COLUMNS = [
  "Date",
  "Name",
  "Phone",
  "Email",
  "Service Requested",
  "Message / Notes",
  "Preferred Contact",
  "Source",
  "Status",
  "Updates Opt-in",
] as const;

export type LeadRow = {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  notes?: string;
  preferredContact?: string;
  source: "Chat" | "Form" | "Text" | "Call";
  updatesOptIn?: boolean;
};

export async function appendLead(lead: LeadRow): Promise<void> {
  const sheetId = process.env[SHEET_ID_ENV];
  if (!sheetId) throw new Error(`${SHEET_ID_ENV} env var not set`);

  const now = new Date().toLocaleString("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "short",
    timeStyle: "short",
  });

  const row = [
    now,
    lead.name,
    lead.phone,
    lead.email ?? "",
    lead.service ?? "",
    lead.notes ?? "",
    lead.preferredContact ?? "",
    lead.source,
    "New",
    lead.updatesOptIn ? "Yes" : "No",
  ];

  const connectors = new ReplitConnectors();
  const range = encodeURIComponent("All Leads!A1");
  const res = await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${sheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values: [row] }),
    },
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Sheets API error ${res.status}: ${text}`);
  }
}

export async function ensureHeaderRow(): Promise<void> {
  const sheetId = process.env[SHEET_ID_ENV];
  if (!sheetId) return;

  const connectors = new ReplitConnectors();
  const range = encodeURIComponent("Sheet1!A1:J1");
  const getRes = await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${sheetId}/values/${range}`,
    { method: "GET" },
  );
  if (!getRes.ok) return;
  const data = (await getRes.json()) as { values?: string[][] };
  if (data.values && data.values.length > 0) return;

  const putRange = encodeURIComponent("All Leads!A1");
  await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${sheetId}/values/${putRange}?valueInputOption=USER_ENTERED`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values: [COLUMNS] }),
    },
  );
}
