import { useState } from 'react';
import {
  Search,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Film,
  Palette,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';

const ASSETS = [
  {
    id: 1,
    title: 'Neon Grid Frame',
    category: 'Overlays',
    format: 'PNG',
    tag: 'Shorts',
    accent: 'from-cyan-500/20 to-blue-600/20',
    note: 'Clean dark-mode border for mobile edits.',
  },
  {
    id: 2,
    title: 'Retro Tape Grain',
    category: 'Textures',
    format: 'OVERLAY',
    tag: 'Reels',
    accent: 'from-amber-500/20 to-orange-600/20',
    note: 'Subtle analog texture for voiceover clips.',
  },
  {
    id: 3,
    title: 'Kinetic Title Pack',
    category: 'Motion',
    format: 'JSON',
    tag: 'Hooks',
    accent: 'from-emerald-500/20 to-teal-600/20',
    note: 'Fast entry cues for 30-second explainers.',
  },
  {
    id: 4,
    title: 'Poster Duo Palette',
    category: 'Palettes',
    format: 'HEX',
    tag: 'Covers',
    accent: 'from-rose-500/20 to-pink-600/20',
    note: 'High-contrast ink and paper swatches.',
  },
];

const CATEGORIES = ['All', 'Overlays', 'Textures', 'Motion', 'Palettes'];

export default function PChub() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  const filtered = ASSETS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q) ||
      item.format.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const handleCopy = (item) => {
    navigator.clipboard?.writeText(`${item.title} (${item.format}) — ${item.note}`);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 text-neutral-950">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight">PChub</h1>
              <p className="text-xs text-neutral-400">Visual asset hub</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs text-neutral-300">
            <Sparkles className="h-3.5 w-3.5" />
            v0.1
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search overlays, palettes, tags..."
            className="w-full rounded-2xl border border-neutral-800 bg-neutral-900 py-3 pr-4 pl-10 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-neutral-600 focus:outline-none"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-neutral-100 text-neutral-950'
                    : 'border border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-neutral-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/70 p-4"
            >
              <div>
                <div
                  className={`mb-3.5 flex h-28 items-center justify-between rounded-xl border border-white/10 bg-gradient-to-br ${item.accent} p-4`}
                >
                  <span className="rounded-md bg-neutral-950/70 px-2 py-1 text-[11px] font-medium text-neutral-200">
                    {item.format}
                  </span>
                  {item.category === 'Motion' ? (
                    <Film className="h-6 w-6 text-neutral-200/80" />
                  ) : item.category === 'Palettes' ? (
                    <Palette className="h-6 w-6 text-neutral-200/80" />
                  ) : (
                    <ImageIcon className="h-6 w-6 text-neutral-200/80" />
                  )}
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-semibold text-neutral-100">{item.title}</h2>
                  <span className="rounded bg-neutral-800 px-2 py-0.5 text-[11px] text-neutral-300">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{item.note}</p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => handleCopy(item)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-neutral-700 bg-neutral-800 px-3 py-2 text-xs font-medium text-neutral-100 hover:bg-neutral-700"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy spec
                    </>
                  )}
                </button>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950 p-2 text-neutral-400 hover:text-neutral-200"
                  aria-label={`Inspect ${item.title}`}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
