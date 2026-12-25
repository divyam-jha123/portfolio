import { motion } from 'framer-motion';
import { Pencil } from 'lucide-react';
import { seriesRoutes, writings } from '../data';
import { Link } from '../router';

const journalSeries = seriesRoutes.filter((series) => series.label);

/** Fixed to the corner so it stays reachable while the page scrolls. */
export function JournalSeries() {
  if (journalSeries.length === 0) return null;

  return (
    <ul className="journal-series">
      {journalSeries.map((series) => (
        <li key={series.slug}>
          <Link to={`/writing/${series.slug}`} className="journal-chip">
            <Pencil size={16} aria-hidden="true" />
            <span>{series.label}</span>
            <span className="journal-chip-dot" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BlogSection() {
  return (
    <motion.section
      id="writing"
      className="section"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="section-label">Writings & Blogs</h2>
      {writings.paragraphs.map((paragraph) => (
        <p className="blog-description" key={paragraph.link.label}>
          {paragraph.lead}
          <a
            href={paragraph.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            {paragraph.link.label}
          </a>
          {paragraph.suffix}
        </p>
      ))}
    </motion.section>
  );
}
