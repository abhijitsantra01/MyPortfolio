import { NextRequest, NextResponse } from "next/server";
import { PROJECTS } from "@/data/projects.config";
import type { HealthStatus, PersonalProject, StatusMap } from "@/types/portfolio";

const HEALTH_TIMEOUT_MS = 3000;

function isHttpUrl(value?: string): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function checkProjectHealth(project: PersonalProject): Promise<HealthStatus> {
  if (project.liveMode === "embedded-demo" || project.liveMode === "case-study") {
    return "static";
  }

  if (!isHttpUrl(project.healthUrl)) {
    return "sleeping";
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS);

  try {
    const response = await fetch(project.healthUrl, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
    });

    return response.ok ? "online" : "sleeping";
  } catch {
    return "sleeping";
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  const targets = slug
    ? PROJECTS.filter((project) => project.slug === slug)
    : PROJECTS;

  const entries = await Promise.all(
    targets.map(async (project) => {
      const status = await checkProjectHealth(project);
      return [project.slug, status] as const;
    })
  );

  const statuses: StatusMap = Object.fromEntries(entries);

  return NextResponse.json(statuses, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
