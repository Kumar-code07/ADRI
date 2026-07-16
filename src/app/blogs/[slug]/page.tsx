import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { BLOG_POSTS, getPost } from "@/lib/blogs";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pill } from "@/components/ui/Pill";
import { BlogCard } from "@/components/cards/BlogCard";
import { getInitials, formatDate } from "@/lib/format";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Blog" };
  return { title: post.title, description: post.excerpt };
}

export default function BlogArticle({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article>
        <Container className="pt-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blogs", href: "/blogs" },
              { label: post.tag },
            ]}
            className="mb-8"
          />
          <div className="mx-auto max-w-3xl text-center">
            <Pill tone="navy">{post.tag}</Pill>
            <h1 className="mt-4 text-display-md">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-slate">
              <span className="flex items-center gap-2">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-texture text-xs font-semibold text-white"
                  aria-hidden
                >
                  {getInitials(post.author)}
                </span>
                <span className="font-medium text-ink">{post.author}</span>
              </span>
              <span aria-hidden>·</span>
              <span>{formatDate(post.date)}</span>
              <span aria-hidden>·</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {post.readMins} min read
              </span>
            </div>
          </div>
        </Container>

        <Container className="mt-10">
          <div className="relative mx-auto aspect-[16/8] max-w-4xl overflow-hidden rounded-card">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
              priority
            />
          </div>
        </Container>

        <Container className="py-section">
          <div className="mx-auto max-w-prose">
            {post.body.map((para, i) => (
              <p
                key={i}
                className="mb-5 text-lg leading-relaxed text-ink/90 first:text-xl first:text-ink"
              >
                {para}
              </p>
            ))}

            <div className="mt-8 rounded-card border border-line bg-ivory-deep/50 p-5 text-sm text-slate">
              <span className="font-medium text-ink">{post.author}</span> · {post.authorRole}.
              This is sample editorial content for the mock phase; published posts pass through
              ADRI&apos;s editorial review (BR-11).
            </div>

            <Link
              href="/blogs"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to Blogs
            </Link>
          </div>
        </Container>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-line bg-ivory-deep/50 py-section">
          <Container>
            <h2 className="text-heading">More from the blog</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <BlogCard key={r.slug} post={r} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
