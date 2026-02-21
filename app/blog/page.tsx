import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on web development, Next.js, and building for the modern web.",
};

interface Post {
  slug: string;
  title: string;
  date: string;
  description: string;
  tag: string;
}

const posts: Post[] = [
  {
    slug: "getting-started-with-nextjs-16",
    title: "Getting Started with Next.js 16",
    date: "February 18, 2026",
    description:
      "Next.js 16 ships with React 19 out of the box. Here's what changed and how to upgrade your existing app with minimal friction.",
    tag: "Next.js",
  },
  {
    slug: "tailwind-css-v4-new-features",
    title: "What's New in Tailwind CSS v4",
    date: "February 10, 2026",
    description:
      "Tailwind v4 replaces the JavaScript config file with native CSS. Learn how @theme, @import, and the new PostCSS plugin simplify your setup.",
    tag: "CSS",
  },
  {
    slug: "bot-detection-with-botid",
    title: "Protecting Your API Routes with BotID",
    date: "January 28, 2026",
    description:
      "BotID lets you add lightweight bot detection to any Next.js API route in minutes. Walk through a real implementation from instrumentation to server-side verification.",
    tag: "Security",
  },
  {
    slug: "react-19-server-components",
    title: "React 19 and the Future of Server Components",
    date: "January 14, 2026",
    description:
      "Server Components fundamentally change how we think about data fetching. This post explores async components, the use() hook, and when to reach for each.",
    tag: "React",
  },
  {
    slug: "typescript-strict-mode-tips",
    title: "Five Tips for Working in TypeScript Strict Mode",
    date: "December 30, 2025",
    description:
      "Strict mode catches real bugs but can feel overwhelming at first. These five patterns will help you write airtight TypeScript without fighting the compiler.",
    tag: "TypeScript",
  },
];

const tagColors: Record<string, string> = {
  "Next.js": "bg-black text-white dark:bg-white dark:text-black",
  CSS: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200",
  Security: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  React: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  TypeScript: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto max-w-2xl px-6 py-16">
        {/* Header */}
        <header className="mb-12">
          <Link
            href="/"
            className="mb-8 inline-block text-sm text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← Home
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Blog
          </h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Thoughts on web development, Next.js, and building for the modern web.
          </p>
        </header>

        {/* Post list */}
        <ul className="space-y-10">
          {posts.map((post) => (
            <li key={post.slug}>
              <article className="group">
                <div className="mb-1 flex items-center gap-3">
                  <time
                    dateTime={post.date}
                    className="text-sm text-zinc-400 dark:text-zinc-500"
                  >
                    {post.date}
                  </time>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${tagColors[post.tag] ?? "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"}`}
                  >
                    {post.tag}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-zinc-900 group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {post.description}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-2 inline-block text-sm font-medium text-zinc-800 underline-offset-2 hover:underline dark:text-zinc-200"
                >
                  Read more →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
