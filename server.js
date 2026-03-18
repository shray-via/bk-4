import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

const seedBooks = [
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

try {
  const count = await prisma.book.count();
  if (count === 0) {
    await prisma.book.createMany({ data: seedBooks });
  }
} catch (error) {
  console.error('Seed skipped:', error.message);
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/books', async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      orderBy: [{ category: 'asc' }, { createdAt: 'asc' }],
    });
    res.json(books);
  } catch (error) {
    console.error('GET /api/books failed:', error.message);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

const server = app.listen(process.env.PORT || 3001);

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  server.close();
});
