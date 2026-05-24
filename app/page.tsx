import { MasterCard } from "@/components/master-card";
import { masters } from "@/lib/masters";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import Link from "next/link";

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <h1>{SITE_NAME}</h1>
        <p>{SITE_DESCRIPTION}</p>
        <Link href="/learn" className="hero-btn">
          开始学习
        </Link>
      </section>

      <section id="masters">
        <h2 className="section-title">投资大师</h2>
        <div className="grid master-grid">
          {masters.map((m) => (
            <MasterCard key={m.slug} master={m} />
          ))}
        </div>
      </section>
    </main>
  );
}
