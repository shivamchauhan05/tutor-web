import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getPosts, imageUrl } from "./posts";
import styles from "./blog.module.css";

const description = "Study tips, subject guides and advice for students and parents from Thinkly Tutor.";

export const metadata = buildPageMetadata({ title: "Blog", description, path: "/blog" });

async function PostList() {
  const posts = await getPosts().catch(() => null);
  if (!posts) return <p className={styles.notice}>Posts are temporarily unavailable. Please check back shortly.</p>;
  if (!posts.length) return <p className={styles.notice}>No articles have been published yet.</p>;

  return (
    <ul className={styles.grid}>
      {posts.map((post) => {
        const cover = imageUrl(post.image);
        return (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className={`${styles.card} study-hover-card`}>
              {cover && <Image src={cover} alt="" width={640} height={360} unoptimized className={styles.cardImage} />}
              <div className={styles.cardBody}>
                <p className={styles.meta}>{[post.category, post.readTime].filter(Boolean).join(" · ")}</p>
                <h2>{post.title}</h2>
                {post.excerpt && <p>{post.excerpt}</p>}
                <span className={styles.read} aria-hidden="true">Read article →</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function BlogPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className={styles.container}>
          <h1>Learning blog</h1>
          <p>{description}</p>
        </div>
      </header>
      <section aria-label="Blog articles" className={`${styles.container} ${styles.section}`}>
        <Suspense fallback={<p className={styles.notice}>Loading articles…</p>}>
          <PostList />
        </Suspense>
      </section>
    </>
  );
}
