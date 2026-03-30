import { NextResponse } from "next/server";
import { saveLead } from "@/lib/storage";
import type { LeadRecord } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const business = String(body.business ?? "").trim();
  const projectId = String(body.projectId ?? "").trim();

  if (!name || !email || !business) {
    return NextResponse.json({ error: "Name, email, and business are required." }, { status: 400 });
  }

  const lead: LeadRecord = {
    id: crypto.randomUUID(),
    name,
    email,
    business,
    projectId,
    createdAt: new Date().toISOString()
  };

  saveLead(lead);

  return NextResponse.json({ success: true, lead });
}
