import fs from "node:fs";
import path from "node:path";
import type { LeadRecord, TransformResult, TransformSummary } from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const projectsPath = path.join(dataDir, "projects.json");
const leadsPath = path.join(dataDir, "leads.json");

function ensureFile(filePath: string) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf8");
  }
}

function readJsonFile<T>(filePath: string) {
  ensureFile(filePath);

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJsonFile<T>(filePath: string, data: T[]) {
  ensureFile(filePath);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

export function saveProject(project: TransformResult) {
  const existing = readJsonFile<TransformResult>(projectsPath);
  const filtered = existing.filter((item) => item.sessionId !== project.sessionId);
  filtered.unshift(project);
  writeJsonFile(projectsPath, filtered);
  return project;
}

export function getProject(id: string) {
  const existing = readJsonFile<TransformResult>(projectsPath);
  return existing.find((item) => item.sessionId === id) || null;
}

export function listProjectSummaries(): TransformSummary[] {
  return readJsonFile<TransformResult>(projectsPath).map((project) => ({
    previewSlug:
      project.structure.navigation.find((item) => project.generatedPages[item.slug])?.slug ||
      Object.keys(project.generatedPages)[0] ||
      "home",
    sessionId: project.sessionId,
    sourceUrl: project.sourceUrl,
    crawledAt: project.crawledAt,
    pageCount: project.pages.length,
    generatedPageCount: Object.keys(project.generatedPages).length,
    title: project.pages[0]?.title || project.sourceUrl
  }));
}

export function saveLead(lead: LeadRecord) {
  const existing = readJsonFile<LeadRecord>(leadsPath);
  existing.unshift(lead);
  writeJsonFile(leadsPath, existing);
  return lead;
}
