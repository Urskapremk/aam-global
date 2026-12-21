import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { getAllPosts, formatPostDate } from '@/lib/blog'
import { getSiteCopy } from '@/lib/site-copy'
import { applyBlogPost, applyBusiness, copyValue } from '@/lib/site-content'
import { getBusiness } from '@/lib/businesses'

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getSiteCopy()
  return {
    title: copyValue(copy, 'blog.meta.title'),
    description: copyValue(copy, 'blog.meta.description'),
  }
}

export default async function BlogIndexPage() {
  const copy = await getSiteCopy()
  const posts = getAllPosts().map((post) => applyBlogPost(post, copy))
  const fishing = applyBusiness(getBusiness('fishing')!, copy)
  const charters = applyBusiness(getBusiness('charters')!, copy)

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-primary">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 80% 60% at 20% 20%, oklch(0.5 0.08 235 / 0.5), transparent), radial-gradient(ellipse 60% 50% at 90% 80%, oklch(0.45 0.06 250 / 0.45), transparent)',
            }}
          />
          <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-32 lg:px-10 lg:pb-20 lg:pt-36">
            <nav className="mb-6 flex items-center gap-2 text-sm text-primary-foreground/70">
              <Link
                href="/"
                className="transition-colors hover:text-primary-foreground"
              >
                {copyValue(copy, 'nav.brand')}
              </Link>
              <span aria-hidden>/</span>
              <span className="text-primary-foreground">{copyValue(copy, 'blog.title')}</span>
            </nav>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary-foreground/70">
              {copyValue(copy, 'blog.eyebrow')}
            </p>
            <h1 className="max-w-3xl text-balance font-serif text-5xl font-medium leading-[1.05] text-primary-foreground sm:text-6xl">
              {copyValue(copy, 'blog.title')}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
              {copyValue(copy, 'blog.subtitle')}
            </p>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            {posts.length === 0 ? (
              <div className="mx-auto max-w-lg text-center">
                <p className="font-serif text-3xl font-medium text-foreground">
                  {copyValue(copy, 'blog.empty.title')}
                </p>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  {copyValue(copy, 'blog.empty.text')}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/fishing"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    {fishing.fullName}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/charters"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    {charters.fullName}
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="grid gap-10 lg:gap-14">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <article className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-[16/10] overflow-hidden lg:col-span-6"
                      >
                        <img
                          src={post.heroImage}
                          alt={post.heroAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>
                      <div className="lg:col-span-6">
                        <p className="text-sm text-muted-foreground">
                          <time dateTime={post.date}>
                            {formatPostDate(post.date)}
                          </time>
                          <span aria-hidden className="mx-2">
                            ·
                          </span>
                          {post.author}
                        </p>
                        <h2 className="mt-3 text-balance font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="transition-colors hover:text-primary"
                          >
                            {post.title}
                          </Link>
                        </h2>
                        <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                          {post.excerpt}
                        </p>
                        {post.tags.length > 0 && (
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                              <li
                                key={tag}
                                className="text-xs uppercase tracking-wider text-accent"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group/link mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
                        >
                          {copyValue(copy, 'blog.readArticle')}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
