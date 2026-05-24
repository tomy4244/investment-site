"use client";

import { SITE_NAME } from "@/lib/site";
import { useEffect, useState } from "react";

type VisitStats = {
  total: number;
  todayCount: number;
  ip: string;
  region: string;
};

const emptyStats: VisitStats = {
  total: 0,
  todayCount: 0,
  ip: "—",
  region: "—",
};

export function SiteFooter() {
  const [stats, setStats] = useState<VisitStats>(emptyStats);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const alreadyRecorded = sessionStorage.getItem("visit-recorded");
        const response = alreadyRecorded
          ? await fetch("/api/visit")
          : await fetch("/api/visit", { method: "POST" });

        if (!response.ok) return;

        const data = (await response.json()) as VisitStats;
        if (!cancelled) {
          setStats(data);
          setLoaded(true);
        }

        if (!alreadyRecorded) {
          sessionStorage.setItem("visit-recorded", "1");
        }
      } catch {
        if (!cancelled) setLoaded(true);
      }
    }

    loadStats();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-stats">
          <p>
            <span className="footer-label">总访问人数</span>
            <span className="footer-value">
              {loaded ? stats.total.toLocaleString() : "…"}
            </span>
          </p>
          <p>
            <span className="footer-label">今日访问人数</span>
            <span className="footer-value">
              {loaded ? stats.todayCount.toLocaleString() : "…"}
            </span>
          </p>
          <p>
            <span className="footer-label">访问者 IP</span>
            <span className="footer-value">{loaded ? stats.ip : "…"}</span>
          </p>
          <p>
            <span className="footer-label">国家/地区</span>
            <span className="footer-value">
              {loaded ? stats.region : "…"}
            </span>
          </p>
        </div>
        <div className="footer-badge">
          <p>
            Visitors:{" "}
            <strong>{loaded ? stats.total.toLocaleString() : "…"}</strong>
          </p>
          <p>
            Current Region:{" "}
            <strong>{loaded ? stats.region : "…"}</strong>
          </p>
        </div>
      </div>
      <p className="footer-copy">© {SITE_NAME} · 仅供学习交流</p>
    </footer>
  );
}
