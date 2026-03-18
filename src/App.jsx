import { motion } from 'framer-motion';
import { ArrowRight, LibraryBig, Sparkles } from 'lucide-react';
import BookCard from './components/BookCard';
import CategoryPill from './components/CategoryPill';

const books = [
  {
    title: 'Tomorrow, and Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    category: 'Contemporary Fiction',
    description:
      'A sharp, emotionally rich novel about friendship, ambition, and the messy brilliance of making art together over decades.',
    whyRead: 'Big-hearted storytelling',
    vibe: 'Inventive & moving',
  },
  {
    title: 'Piranesi',
    author: 'Susanna Clarke',
    category: 'Fantasy',
    description:
      'A mysterious, elegant fantasy set inside an endless house of statues and tides, where every page deepens the wonder.',
    whyRead: 'Short but unforgettable',
    vibe: 'Dreamlike & strange',
  },
  {
    title: 'The Creative Act: A Way of Being',
    author: 'Rick Rubin',
    category: 'Nonfiction',
    description:
      'A reflective guide to creativity that feels less like a manual and more like a calm conversation about noticing, making, and refining.',
    whyRead: 'Instant inspiration',
    vibe: 'Calm & energizing',
  },
  {
    title: 'Educated',
    author: 'Tara Westover',
    category: 'Nonfiction',
    description:
      'A gripping memoir about self-invention, family loyalty, and the transformative power of education told with remarkable clarity.',
    whyRead: 'Impossible to put down',
    vibe: 'Intense & illuminating',
  },
];

const categories = ['Contemporary Fiction', 'Fantasy', 'Nonfiction'];

export default function App() {
  return (
    <main className="min-h-screen bg-hero-radial">
      <section className="px-4 pb-10 pt-6 sm:px-5 md:px-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-ink-900 via-ink-950 to-ink-800 px-5 py-8 shadow-glow sm:px-7 md:px-10 md:py-12"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-cream-100">
                  <Sparkles className="h-4 w-4 text-ember-400" />
                  Your next reading list
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight text-cream-50 md:text-6xl">
                  Four books worth your time, across three standout categories.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-200 md:text-lg">
                  This shelf mixes one buzzy contemporary novel, one transportive fantasy, and two nonfiction picks that will stay with you long after the last page.
                </p>
              </div>

              <div className="rounded-[28px] bg-white/5 p-5 ring-1 ring-white/10 md:max-w-sm">
                <div className="flex items-center gap-3 text-cream-50">
                  <LibraryBig className="h-8 w-8 text-gold-300" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-cream-200">Reading mix</p>
                    <p className="text-2xl font-bold">4 books · 3 categories</p>
                  </div>
                </div>
                <p className="mt-4 text-base text-cream-200">
                  Balanced for curiosity, momentum, and a little bit of awe.
                </p>
                <button className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ember-500 px-5 py-3 text-base font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]">
                  Start with the fiction pick
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>

          <section className="mt-8">
            <div className="mb-5 flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <CategoryPill key={category} label={category} active={index === 0} />
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {books.map((book, index) => (
                <BookCard key={book.title} book={book} index={index} />
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
