import { NextRequest, NextResponse } from "next/server";

const GHL_WEBHOOK_URL = process.env.GHL_WEBHOOK_URL;

/** Split a full name into first/last: last word is the last name, the rest is the first name. */
function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = String(fullName || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return { firstName: parts.slice(0, -1).join(" "), lastName: parts[parts.length - 1] };
}

/** Best-effort US E.164 normalization: prepend +1 for 10-digit numbers. */
function toE164US(raw: string): string {
  const value = String(raw || "").trim();
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  if (value.startsWith("+")) return value;
  return digits ? `+${digits}` : "";
}

export async function POST(req: NextRequest) {
  const { fullName, email, phone, projectType, projectLocation, projectDetails } =
    await req.json();

  // Required-field gate at the boundary.
  if (!email || !phone) {
    return NextResponse.json(
      { error: "Missing required fields: email and phone are required." },
      { status: 400 },
    );
  }

  const { firstName, lastName } = splitName(fullName);

  const body = {
    firstName,
    lastName,
    email,
    phone: toE164US(phone),
    source: "Website - Concrete Quote Form",
    project_type: projectType ?? "",
    project_location: projectLocation ?? "",
    project_details: projectDetails ?? "",
  };

  // A CRM hiccup must never block a lead: log failures, still return success.
  if (!GHL_WEBHOOK_URL) {
    return NextResponse.json({ success: true, crm: "not_configured" });
  }

  try {
    const res = await fetch(GHL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[crm-lead] GHL webhook returned ${res.status}`);
      return NextResponse.json({ success: true, crm: "failed" });
    }
  } catch (err) {
    console.error("[crm-lead] GHL webhook error:", err);
    return NextResponse.json({ success: true, crm: "failed" });
  }

  return NextResponse.json({ success: true, crm: "ok" });
}
