import type { Master } from "@/lib/masters";
import { MasterAvatar } from "./master-avatar";
import Link from "next/link";

export function MasterCard({ master }: { master: Master }) {
  const profileHref = `/masters/${master.slug}`;

  return (
    <article className="card master-card">
      <div className="master-card-head">
        <MasterAvatar master={master} size="lg" linked />
        <div className="master-card-titles">
          <Link href={profileHref}>
            <h3>{master.name}</h3>
          </Link>
          <p className="master-name-en">{master.nameEn}</p>
        </div>
      </div>
      <p className="master-tagline">{master.tagline}</p>
      {master.articles.length > 0 && (
        <>
          <h4>推荐文章</h4>
          <ul>
            {master.articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/articles/${a.slug}`}>{a.title}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <Link href={profileHref} className="master-card-more">
        查看详情 →
      </Link>
    </article>
  );
}
