import { ReplitConnectors } from "@replit/connectors-sdk";

export const SHEET_ID_ENV = "LEADS_SHEET_ID";

export const COLUMNS = [
  "Date",
  "Name",
  "Phone",
  "Email",
  "Area",
  "Service Requested",
  "Message / Notes",
  "Preferred Contact",
  "Source",
  "Status",
  "Updates Opt-in",
] as const;

export type LeadRow = {
  name: string;
  phone?: string;
  email?: string;
  area?: string;
  service?: string;
  notes?: string;
  preferredContact?: string;
  source: "Chat" | "Form" | "Text" | "Call";
  updatesOptIn?: boolean;
};

function getConnectors() {
  return new ReplitConnectors();
}

function sheetId() {
  const id = process.env[SHEET_ID_ENV];
  if (!id) throw new Error(`${SHEET_ID_ENV} env var not set`);
  return id;
}

/** Normalise a phone string to its last 10 digits for comparison. */
function normalizePhone(p: string): string {
  return p.replace(/\D/g, "").slice(-10);
}

/**
 * Read all Phone values (column C) from "All Leads" and return the 1-based
 * sheet row number of the first match, or null if not found.
 */
export async function findExistingLeadRow(phone: string): Promise<number | null> {
  if (!phone || normalizePhone(phone).length < 10) return null;

  const id = sheetId();
  const connectors = getConnectors();
  const range = encodeURIComponent("All Leads!C:C");
  const res = await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${id}/values/${range}`,
    { method: "GET" },
  );
  if (!res.ok) return null;

  const data = (await res.json()) as { values?: string[][] };
  if (!data.values) return null;

  const needle = normalizePhone(phone);
  for (let i = 1; i < data.values.length; i++) {
    const cell = data.values[i]?.[0] ?? "";
    if (normalizePhone(cell) === needle) {
      return i + 1; // sheet rows are 1-indexed; row 1 is the header
    }
  }
  return null;
}

/**
 * Append a note to the "Message / Notes" cell (column F) of an existing row.
 */
export async function appendNoteToExistingLead(
  rowIndex: number,
  newNote: string,
): Promise<void> {
  const id = sheetId();
  const connectors = getConnectors();

  // Read current notes
  const range = encodeURIComponent(`All Leads!F${rowIndex}`);
  const getRes = await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${id}/values/${range}`,
    { method: "GET" },
  );

  let current = "";
  if (getRes.ok) {
    const data = (await getRes.json()) as { values?: string[][] };
    current = data.values?.[0]?.[0] ?? "";
  }

  const now = new Date().toLocaleString("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "short",
    timeStyle: "short",
  });
  const updated = current
    ? `${current}\n[${now}] ${newNote}`
    : `[${now}] ${newNote}`;

  await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${id}/values/${range}?valueInputOption=USER_ENTERED`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values: [[updated]] }),
    },
  );
}

export async function appendLead(lead: LeadRow): Promise<void> {
  const id = sheetId();

  const now = new Date().toLocaleString("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "short",
    timeStyle: "short",
  });

  const row = [
    now,
    lead.name,
    lead.phone ?? "",
    lead.email ?? "",
    lead.area ?? "",
    lead.service ?? "",
    lead.notes ?? "",
    lead.preferredContact ?? "",
    lead.source,
    "New",
    lead.updatesOptIn ? "Yes" : "No",
  ];

  const connectors = getConnectors();
  const range = encodeURIComponent("All Leads!A1");
  const res = await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${id}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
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
  const id = process.env[SHEET_ID_ENV];
  if (!id) return;

  const connectors = getConnectors();
  const range = encodeURIComponent("Sheet1!A1:J1");
  const getRes = await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${id}/values/${range}`,
    { method: "GET" },
  );
  if (!getRes.ok) return;
  const data = (await getRes.json()) as { values?: string[][] };
  if (data.values && data.values.length > 0) return;

  const putRange = encodeURIComponent("All Leads!A1");
  await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${id}/values/${putRange}?valueInputOption=USER_ENTERED`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values: [COLUMNS] }),
    },
  );
}
