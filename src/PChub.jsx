import { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Film,
  Palette,
  Copy,
  Check,
  ArrowDown,
  Zap,
  TrendingUp,
  Flame,
  Star,
} from 'lucide-react';

const ASSETS = [
  {
    id: 1,
    title: 'Neon Grid Frame',
    category: 'Overlays',
    format: 'PNG',
    tag: 'Shorts',
    accent: 'from-cyan-500/40 via-blue-500/30 to-indigo-600/40',
    glow: 'hover:shadow-cyan-500/30 hover:border-cyan-400/60',
    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',
    note: 'Glowing dark-mode border built for high-retention mobile edits.',
    downloads: '2.4k',
  },
  {
    id: 2,
    title: 'Retro Tape Grain',
    category: 'Textures',
    format: 'OVERLAY',
    tag: 'Reels',
    accent: 'from-amber-500/40 via-orange-500/30 to-rose-600/40',
    glow: 'hover:shadow-orange-500/30 hover:border-orange-400/60',
    badge: 'bg-orange-500/20 text-orange-200 border-orange-400/30',
    note: 'Warm analog film texture that makes voiceover clips feel cinematic.',
    downloads: '1.9k',
  },
  {
    id: 3,
    title: 'Kinetic Title Pack',
    category: 'Motion',
    format: 'JSON',
    tag: 'Hooks',
    accent: 'from-emerald-500/40 via-teal-500/30 to-cyan-600/40',
    glow: 'hover:shadow-emerald-500/30 hover:border-emerald-400/60',
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
    note: 'Snappy 30-second explainer cues designed to stop the scroll.',
    downloads: '3.1k',
  },
  {
    id: 4,
    title: 'Poster Duo Palette',
    category: 'Palettes',
    format: 'HEX',
    tag: 'Covers',
    accent: 'from-fuchsia-500/40 via-pink-500/30 to-rose-600/40',
    glow: 'hover:shadow-pink-500/30 hover:border-pink-400/60',
    badge: 'bg-pink-500/20 text-pink-200 border-pink-400/30',
    note: 'High-contrast ink and neon swatches ready for thumbnails & covers.',
    downloads: '1.5k',
  },
];

const CATEGORIES = ['All', 'Overlays', 'Textures', 'Motion', 'Palettes'];

const LIVE_FACTS = [
  {
    icon: Flame,
    title: 'Mobile-First Ready',
    desc: 'Every overlay and palette is tuned for 9:16 Shorts and Reels screens.',
    color: 'from-orange-500/20 to-rose-500/20 border-orange-400/30 text-orange-300',
  },
  {
    icon: Zap,
    title: 'Instant Copy Specs',
    desc: 'One tap copies the exact format, tag, and usage note straight to your clipboard.',
    color: 'from-cyan-500/20 to-blue-500/20 border-cyan-400/30 text-cyan-300',
  },
  {
    icon: TrendingUp,
    title: 'Creator Tuned',
    desc: 'Built around high-contrast colors that pop on bright outdoor displays.',
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-400/30 text-emerald-300',
  },
];

export default function PChub() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [pulseCount, setPulseCount] = useState(8942);

  // Subtle live counter tick so the page feels alive
  useEffect(() => {
    const timer = setInterval(() => {
      setPulseCount((c) => c + Math.floor(Math.random() * 3) + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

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
    <div className="relative min-h-screen overflow-x-hidden bg-neutral-950 text-neutral-100">
      {/* Ambient glowing background objects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-72 w-72 animate-pulse rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 animate-pulse rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-72 w-72 animate-pulse rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-fuchsia-500 text-white shadow-lg shadow-cyan-500/25">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-white via-cyan-200 to-fuchsia-200 bg-clip-text text-base font-bold tracking-tight text-transparent">
                PChub
              </h1>
              <p className="text-[11px] text-neutral-400">Visual asset hub</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
            Live v0.2
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl space-y-8 px-4 py-6">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/15 via-violet-500/15 to-fuchsia-500/15 p-6 shadow-2xl sm:p-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-cyan-200 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            Fresh creator drops every week
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Level up your edits with{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
              bold visual packs
            </span>
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-neutral-300">
            Grab glowing frames, analog grain textures, motion cues, and high-contrast color palettes built for Shorts, Reels, and thumbnails.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#assets"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-2.5 text-xs font-bold text-neutral-950 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.03]"
            >
              Explore Assets
              <ArrowDown className="h-4 w-4" />
            </a>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-neutral-950/60 px-4 py-2.5 text-xs text-neutral-200">
              <Star className="h-4 w-4 text-amber-400" />
              <span>
                <strong className="text-white">{pulseCount.toLocaleString()}</strong> total views
              </span>
            </div>
          </div>
        </section>

        {/* Live Stats Strip */}
        <section className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 to-neutral-900/80 p-3.5 text-center">
            <p className="text-xl font-bold text-cyan-300">{ASSETS.length}+</p>
            <p className="text-[11px] text-neutral-400">Starter Packs</p>
          </div>
          <div className="rounded-2xl border border-fuchsia-400/25 bg-gradient-to-br from-fuchsia-500/15 to-neutral-900/80 p-3.5 text-center">
            <p className="text-xl font-bold text-fuchsia-300">100%</p>
            <p className="text-[11px] text-neutral-400">Free to Copy</p>
          </div>
          <div className="rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/15 to-neutral-900/80 p-3.5 text-center">
            <p className="text-xl font-bold text-emerald-300">24/7</p>
            <p className="text-[11px] text-neutral-400">Live Online</p>
          </div>
        </section>

        {/* Search & Categories */}
        <section id="assets" className="scroll-mt-20 space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-cyan-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search overlays, palettes, tags..."
              className="w-full rounded-2xl border border-white/15 bg-neutral-900/80 py-3.5 pr-4 pl-11 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/25 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-neutral-950 shadow-md shadow-cyan-500/20'
                      : 'border border-white/10 bg-neutral-900/80 text-neutral-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Asset Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filtered.map((item) => (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-3xl border border-white/10 bg-neutral-900/75 p-4 shadow-xl backdrop-blur transition duration-300 hover:-translate-y-1 ${item.glow}`}
              >
                <div>
                  <div
                    className={`mb-4 flex h-32 items-center justify-between rounded-2xl border border-white/15 bg-gradient-to-br ${item.accent} p-4 transition duration-300 group-hover:scale-[1.01]`}
                  >
                    <span className="rounded-lg bg-neutral-950/70 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur">
                      {item.format}
                    </span>
                    <div className="rounded-xl bg-neutral-950/40 p-2.5 backdrop-blur">
                      {item.category === 'Motion' ? (
                        <Film className="h-6 w-6 text-white" />
                      ) : item.category === 'Palettes' ? (
                        <Palette className="h-6 w-6 text-white" />
                      ) : (
                        <ImageIcon className="h-6 w-6 text-white" />
                      )}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${item.badge}`}>
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">{item.note}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-neutral-400">
                    {item.downloads} uses
                  </span>
                  <button
                    onClick={() => handleCopy(item)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-gradient-to-r hover:from-cyan-400 hover:to-fuchsia-500 hover:text-neutral-950"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy spec
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Scrollable Quick Facts Section */}
        <section className="space-y-4 pt-2 pb-10">
          <h2 className="text-lg font-bold tracking-tight text-white">
            Why creators use <span className="text-cyan-300">PChub</span>
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {LIVE_FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.title}
                  className={`rounded-2xl border bg-gradient-to-br p-4 ${fact.color}`}
                >
                  <Icon className="mb-2.5 h-5 w-5" />
                  <h3 className="text-sm font-bold text-white">{fact.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-300">{fact.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
