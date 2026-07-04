import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react";
import articles from "@/data/articles";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = articles.find((a) => a.slug === slug);
  const others = articles.filter((a) => a.slug !== slug).slice(0, 2);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-500">
        <p className="text-lg font-semibold">Article not found.</p>
        <Link href="/blog" className="text-sm text-primary hover:underline flex items-center gap-1"><ArrowLeft size={14} /> Back to resources</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-xs">OH</span>
            </div>
            <span className="font-bold text-slate-900 text-sm tracking-wide uppercase">Opada Admin Hubs</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/blog" className="text-sm text-slate-600 hover:text-primary transition-colors">Resources</Link>
            <Link href="/#services" className="text-sm text-slate-600 hover:text-primary transition-colors">Services</Link>
            <Link href="/#pricing" className="text-sm text-slate-600 hover:text-primary transition-colors">Pricing</Link>
            <Link
              href="/"
              className="text-sm font-semibold bg-primary text-white px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-12 max-w-3xl">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/blog" className="text-sm text-slate-400 hover:text-primary flex items-center gap-1 transition-colors w-fit">
            <ArrowLeft size={14} /> Back to Resources
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${post.categoryColor} mb-4`}>{post.category}</span>
          <h1 className="text-4xl font-bold text-slate-900 leading-tight mb-5">{post.title}</h1>
          <p className="text-lg text-slate-500 leading-relaxed mb-6">{post.excerpt}</p>

          {/* Meta row */}
          <div className="flex items-center gap-5 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className={`w-9 h-9 rounded-full ${post.color} flex items-center justify-center text-white text-xs font-bold`}>{post.initials}</div>
              <div>
                <p className="text-sm font-semibold text-slate-700 leading-none">{post.author}</p>
                <p className="text-xs text-slate-400 mt-0.5">{post.authorRole}</p>
              </div>
            </div>
            <div className="h-4 w-px bg-slate-200" />
            <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
            <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
          </div>
        </motion.div>

        {/* Body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="prose prose-slate prose-lg max-w-none"
        >
          {post.body.map((section, i) => {
            if (section.type === "paragraph") {
              return (
                <p key={i} className="text-slate-600 leading-relaxed mb-5 text-[17px]">{section.content}</p>
              );
            }
            if (section.type === "heading") {
              return (
                <h2 key={i} className="text-xl font-bold text-slate-900 mt-10 mb-3">{section.content}</h2>
              );
            }
            if (section.type === "subheading") {
              return (
                <h3 key={i} className="text-lg font-semibold text-slate-800 mt-7 mb-2">{section.content}</h3>
              );
            }
            if (section.type === "bullets" && section.items) {
              return (
                <ul key={i} className="my-5 space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-600 text-[17px]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            if (section.type === "callout") {
              return (
                <div key={i} className="my-8 pl-5 border-l-4 border-primary bg-primary/5 py-4 pr-4 rounded-r-xl">
                  <p className="text-slate-700 font-medium italic text-[17px] leading-relaxed">{section.content}</p>
                </div>
              );
            }
            return null;
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-14 rounded-2xl bg-primary px-8 py-10 text-center"
        >
          <h2 className="text-xl font-bold text-white mb-2">Ready to get started?</h2>
          <p className="text-white/70 mb-5 text-sm">Book a free 30-minute consultation — no commitment required.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white text-primary font-semibold text-sm px-6 py-3 rounded-full hover:bg-slate-50 transition-colors"
          >
            Book free consultation <ArrowRight size={14} />
          </Link>
        </motion.div>

        {/* More articles */}
        {others.length > 0 && (
          <div className="mt-16">
            <h3 className="text-lg font-bold text-slate-900 mb-6">More from our resources</h3>
            <div className="grid md:grid-cols-2 gap-5">
              {others.map((other) => (
                <Link key={other.slug} href={`/blog/${other.slug}`}>
                  <article className="group bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${other.categoryColor}`}>{other.category}</span>
                      <span className="text-xs text-slate-400">{other.readTime}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 leading-snug group-hover:text-primary transition-colors">{other.title}</p>
                    <span className="text-xs text-primary flex items-center gap-1 group-hover:gap-2 transition-all font-medium">Read <ArrowRight size={11} /></span>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8 mt-12">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Opada Admin Hubs. All rights reserved.</p>
          <Link href="/" className="hover:text-primary transition-colors">← Back to home</Link>
        </div>
      </footer>
    </div>
  );
}
