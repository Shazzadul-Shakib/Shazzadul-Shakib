import Link from "next/link";
import { notFound } from "next/navigation";
import Article from "@/components/blog/Article";
import { HiArrowLeft } from "react-icons/hi2";
import type { Metadata } from "next";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";

async function getBlog(slug: string) {
  try {
    await connectDB();
    const blog = await Blog.findOne({ slug, published: true }).lean();
    return blog ? JSON.parse(JSON.stringify(blog)) : null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: "Post Not Found" };

  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      ...(blog.coverImage && {
        images: [{ url: blog.coverImage, width: 1200, height: 630, alt: blog.title }],
      }),
    },
    twitter: {
      card: blog.coverImage ? "summary_large_image" : "summary",
      title: blog.title,
      description: blog.excerpt,
      ...(blog.coverImage && { images: [blog.coverImage] }),
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();

  return (
    <article className='mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-20'>
      <Link href='/blog' className='link mb-10'>
        <HiArrowLeft aria-hidden /> All posts
      </Link>
      <Article post={blog} linkTags />
    </article>
  );
}
