import { BackButton } from "@/components/back-button";
import { MasterAvatar } from "@/components/master-avatar";
import { getMasterBySlug, masters } from "@/lib/masters";
import { SITE_NAME } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return masters.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const master = getMasterBySlug(slug);
  return master
    ? { title: `${master.name} | ${SITE_NAME}` }
    : { title: "未找到 | " + SITE_NAME };
}

export default async function MasterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const master = getMasterBySlug(slug);
  if (!master) notFound();

  return (
    <main className="page">
      <BackButton />
      <article className="card master-detail">
        <div className="master-detail-header">
          <MasterAvatar master={master} size="lg" />
          <div>
            <h1>{master.name}</h1>
            <p className="master-name-en">{master.nameEn}</p>
            <p className="master-tagline">{master.tagline}</p>
          </div>
        </div>

        <section className="detail-section">
          <h2>投资人简介</h2>
          <p>{master.bio}</p>
        </section>

        <section className="detail-section">
          <h2>代表作 / 代表书</h2>
          <ul className="detail-list">
            {master.books.map((book) => (
              <li key={book}>{book}</li>
            ))}
          </ul>
        </section>

        <section className="detail-section">
          <h2>投资风格与核心理念</h2>
          <p>{master.philosophy}</p>
        </section>

        {master.articles.length > 0 && (
          <section className="detail-section">
            <h2>站内学习文章</h2>
            <ul className="detail-list">
              {master.articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/articles/${a.slug}`}>{a.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
