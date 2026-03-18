import { motion } from 'framer-motion';
import { BookOpen, Star } from 'lucide-react';

export default function BookCard({ book, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur-sm"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-cream-100">
            {book.category}
          </p>
          <h3 className="text-2xl font-bold tracking-tight text-cream-50">{book.title}</h3>
          <p className="mt-1 text-base text-cream-200">by {book.author}</p>
        </div>
        <div className="rounded-2xl bg-ember-500/15 p-3 text-ember-400">
          <BookOpen className="h-6 w-6" />
        </div>
      </div>

      <p className="text-base leading-relaxed text-cream-100/90">{book.description}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-gold-300">
          <Star className="h-5 w-5 fill-current" />
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">
            {book.whyRead}
          </span>
        </div>
        <span className="rounded-full bg-sage-400/15 px-3 py-2 text-sm font-medium text-sage-300">
          {book.vibe}
        </span>
      </div>
    </motion.article>
  );
}
