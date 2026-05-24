"use client";

import { BackButton } from "@/components/back-button";
import {
  TOTAL_LEARN_ARTICLES,
  getDailyQuote,
  learnStages,
  type LearnStage,
} from "@/lib/learn-path";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Star,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

const ALL_LEARN_SLUGS = learnStages.flatMap((s) =>
  s.articles.map((a) => a.slug),
);

const COMPLETED_KEY = "learn-completed";
const FAVORITES_KEY = "learn-favorites";

function loadSlugs(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((s): s is string => typeof s === "string")
      : [];
  } catch {
    return [];
  }
}

function saveSlugs(key: string, slugs: string[]) {
  localStorage.setItem(key, JSON.stringify(slugs));
}

function toggleSlug(list: string[], slug: string): string[] {
  return list.includes(slug)
    ? list.filter((s) => s !== slug)
    : [...list, slug];
}

function stageProgress(stage: LearnStage, completed: string[]) {
  const done = stage.articles.filter((a) => completed.includes(a.slug)).length;
  return { done, total: stage.articles.length };
}

export function LearnDashboard() {
  const [mounted, setMounted] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setCompleted(loadSlugs(COMPLETED_KEY));
    setFavorites(loadSlugs(FAVORITES_KEY));
    setMounted(true);
  }, []);

  const quote = useMemo(() => getDailyQuote(), []);

  const completedCount = ALL_LEARN_SLUGS.filter((slug) =>
    completed.includes(slug),
  ).length;
  const progressPercent = Math.round(
    (completedCount / TOTAL_LEARN_ARTICLES) * 100,
  );

  const toggleCompleted = useCallback((slug: string) => {
    setCompleted((prev) => {
      const next = toggleSlug(prev, slug);
      saveSlugs(COMPLETED_KEY, next);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((prev) => {
      const next = toggleSlug(prev, slug);
      saveSlugs(FAVORITES_KEY, next);
      return next;
    });
  }, []);

  const getEnterHref = (stage: LearnStage) => {
    const next = stage.articles.find((a) => !completed.includes(a.slug));
    return `/articles/${(next ?? stage.articles[0]).slug}`;
  };

  return (
    <main className="page learn-page">
      <BackButton />
      <header className="learn-header">
        <h1>投资学习路线</h1>
        <p>按阶段循序渐进，记录进度，收藏重点文章。</p>
      </header>

      <section className="card learn-quote">
        <p className="learn-quote-label">每日一言</p>
        <blockquote>「{quote.text}」</blockquote>
        <p className="learn-quote-author">— {quote.author}</p>
      </section>

      <section className="card learn-progress-card">
        <div className="learn-progress-top">
          <h2>总体进度</h2>
          <span className="learn-progress-percent">
            {mounted ? `${progressPercent}%` : "—"}
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: mounted ? `${progressPercent}%` : "0%" }}
          />
        </div>
        <p className="learn-progress-meta">
          {mounted
            ? `已完成 ${completedCount} / ${TOTAL_LEARN_ARTICLES} 篇`
            : "加载进度中…"}
          {mounted && favorites.length > 0 && (
            <span> · 已收藏 {favorites.length} 篇</span>
          )}
        </p>
      </section>

      <div className="learn-stages">
        {learnStages.map((stage, index) => {
          const { done, total } = stageProgress(stage, completed);
          const stagePercent = total > 0 ? Math.round((done / total) * 100) : 0;
          const isStageComplete = done === total && total > 0;

          return (
            <article key={stage.id} className="card learn-stage-card">
              <div className="learn-stage-head">
                <div>
                  <span className="learn-stage-badge">第 {index + 1} 阶段</span>
                  <h3>{stage.title}</h3>
                </div>
                {mounted && isStageComplete && (
                  <span className="learn-done-badge">已完成</span>
                )}
              </div>

              <p className="learn-stage-desc">{stage.description}</p>

              <div className="learn-stage-progress">
                <span>阶段进度</span>
                <span>{mounted ? `${stagePercent}%` : "—"}</span>
              </div>
              <div className="progress-bar progress-bar-sm">
                <div
                  className="progress-bar-fill"
                  style={{ width: mounted ? `${stagePercent}%` : "0%" }}
                />
              </div>

              <ul className="learn-article-list">
                {stage.articles.map((article) => {
                  const isDone = completed.includes(article.slug);
                  const isFav = favorites.includes(article.slug);

                  return (
                    <li key={article.slug} className="learn-article-item">
                      <button
                        type="button"
                        onClick={() => toggleCompleted(article.slug)}
                        className="learn-icon-btn"
                        aria-label={
                          isDone ? "标记为未完成" : "标记为已完成"
                        }
                      >
                        {mounted && isDone ? (
                          <CheckCircle2 className="icon-done" size={20} />
                        ) : (
                          <Circle size={20} />
                        )}
                      </button>

                      <BookOpen size={16} className="learn-book-icon" />

                      <Link
                        href={`/articles/${article.slug}`}
                        className="learn-article-link"
                      >
                        {article.title}
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleFavorite(article.slug)}
                        className="learn-icon-btn"
                        aria-label={isFav ? "取消收藏" : "收藏文章"}
                      >
                        <Star
                          size={16}
                          className={mounted && isFav ? "icon-fav" : ""}
                          fill={mounted && isFav ? "currentColor" : "none"}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              <Link href={getEnterHref(stage)} className="hero-btn learn-enter-btn">
                进入本阶段
                <ChevronRight size={18} aria-hidden />
              </Link>
            </article>
          );
        })}
      </div>
    </main>
  );
}
