import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import articles from "@/data/articles";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Blog() {
  const [featured, ...rest] = articles;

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
            <Link href="/#services" className="text-sm text-slate-600 hover:text-primary transition-colors">Services</Link>
            <Link href="/#pricing" className="text-sm text-slate-600 hover:text-primary transition-colors">Pricing</Link>
            <Link href="/#contact" className="text-sm text-slate-600 hover:text-primary transition-colors">Contact</Link>
            <Link
              href="/#booking"
              className="text-sm font-semibold bg-primary text-white px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-white to-slate-50">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
          <span className="inline-block text-primary font-semibold tracking-wider uppercase text-sm mb-4">Resources</span>
          <h1 className="text-5xl font-bold text-slate-900 mb-4 leading-tight">Insights for smarter business</h1>
          <p className="text-lg text-slate-500">Practical guidance on running leaner, more productive operations from the team at Opada Admin Hubs.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 py-16 max-w-5xl">

        {/* Featured article */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="mb-16"
        >
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Featured</p>
          <Link href={`/blog/${featured.slug}`}>
            <div className="group grid md:grid-cols-2 gap-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              {/* Colour panel */}
              <div className={`${featured.color} min-h-[220px] md:min-h-full flex items-center justify-center p-10`}>
                <div className="text-center">
                  <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full bg-white/20 text-white mb-4`}>{featured.category}</span>
                  <p className="text-white/70 text-sm">Featured Article</p>
                </div>
              </div>
              {/* Content */}
              <div className="p-8 flex flex-col justify-center gap-4">
                <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full ${featured.categoryColor}`}>{featured.category}</span>
                <h2 className="text-2xl font-bold text-slate-900 leading-snug group-hover:text-primary transition-colors">{featured.title}</h2>
                <p className="text-slate-500 text-sm leading-relaxed">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-slate-400 pt-2">
                  <span className="flex items-center gap-1"><Clock size={11} /> {featured.readTime}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} /> {featured.date}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full ${featured.color} flex items-center justify-center text-white text-xs font-bold`}>{featured.initials}</div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700">{featured.author}</p>
                      <p className="text-[11px] text-slate-400">{featured.authorRole}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-primary flex items-center gap-1 group-hover:gap-2 transition-all">Read article <ArrowRight size={12} /></span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Rest of articles */}
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {rest.map((post) => (
            <motion.div key={post.slug} variants={fadeIn}>
              <Link href={`/blog/${post.slug}`}>
                <article className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden h-full">
                  <div className={`h-1.5 w-full ${post.color}`} />
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${post.categoryColor}`}>{post.category}</span>
                      <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={10} /> {post.readTime}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-full ${post.color} flex items-center justify-center text-white text-[10px] font-bold`}>{post.initials}</div>
                        <div>
                          <p className="text-xs font-semibold text-slate-700">{post.author}</p>
                          <p className="text-[11px] text-slate-400">{post.date}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-primary flex items-center gap-1 group-hover:gap-2 transition-all">Read <ArrowRight size={12} /></span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 rounded-3xl bg-primary px-8 py-12 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-3">Ready to reclaim your time?</h2>
          <p className="text-white/70 mb-6 max-w-md mx-auto text-sm">Book a free 30-minute consultation and let's talk through what Opada Admin Hubs can do for your business.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white text-primary font-semibold text-sm px-6 py-3 rounded-full hover:bg-slate-50 transition-colors"
          >
            Book a free consultation <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8 mt-8">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Opada Admin Hubs. All rights reserved.</p>
          <Link href="/" className="hover:text-primary transition-colors">← Back to home</Link>
        </div>
      </footer>
    </div>
  );
}
