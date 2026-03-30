import { NextResponse } from "next/server";
import { listProjectSummaries } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ projects: listProjectSummaries() });
}
