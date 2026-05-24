import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

type StatsData = {
  total: number;
  today: string;
  todayCount: number;
  lastIp: string;
  lastRegion: string;
};

const STATS_FILE = path.join(process.cwd(), "data", "stats.json");

let memoryStats: StatsData | null = null;

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function defaultStats(): StatsData {
  return {
    total: 0,
    today: getToday(),
    todayCount: 0,
    lastIp: "—",
    lastRegion: "—",
  };
}

async function readStats(): Promise<StatsData> {
  if (memoryStats) return { ...memoryStats };

  try {
    const raw = await fs.readFile(STATS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as StatsData;
    memoryStats = parsed;
    return { ...parsed };
  } catch {
    return defaultStats();
  }
}

async function writeStats(stats: StatsData): Promise<void> {
  memoryStats = { ...stats };
  try {
    await fs.mkdir(path.dirname(STATS_FILE), { recursive: true });
    await fs.writeFile(STATS_FILE, JSON.stringify(stats, null, 2), "utf-8");
  } catch {
    // Fallback to in-memory only (e.g. read-only filesystem)
  }
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "127.0.0.1";
  return request.headers.get("x-real-ip") || "127.0.0.1";
}

async function resolveRegion(ip: string): Promise<{ ip: string; region: string }> {
  if (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip.startsWith("192.168.") ||
    ip.startsWith("10.")
  ) {
    return { ip, region: "Local / 本地网络" };
  }

  try {
    const res = await fetch(
      `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,regionName,city,query`,
      { signal: AbortSignal.timeout(5000) },
    );
    const data = (await res.json()) as {
      status?: string;
      country?: string;
      regionName?: string;
      city?: string;
      query?: string;
    };
    if (data.status === "success") {
      const place = [data.country, data.regionName || data.city]
        .filter(Boolean)
        .join(" · ");
      return { ip: data.query || ip, region: place || "Unknown" };
    }
  } catch {
    // ignore geo lookup errors
  }

  return { ip, region: "Unknown / 未知" };
}

function normalizeTodayCount(stats: StatsData): StatsData {
  const today = getToday();
  if (stats.today !== today) {
    return { ...stats, today, todayCount: 0 };
  }
  return stats;
}

export async function GET() {
  const stats = normalizeTodayCount(await readStats());
  return NextResponse.json({
    total: stats.total,
    todayCount: stats.todayCount,
    ip: stats.lastIp,
    region: stats.lastRegion,
  });
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const geo = await resolveRegion(ip);

  let stats = normalizeTodayCount(await readStats());
  stats.total += 1;
  stats.todayCount += 1;
  stats.lastIp = geo.ip;
  stats.lastRegion = geo.region;

  await writeStats(stats);

  return NextResponse.json({
    total: stats.total,
    todayCount: stats.todayCount,
    ip: geo.ip,
    region: geo.region,
  });
}
