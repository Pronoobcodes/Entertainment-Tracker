'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, Check, ChevronDown, ChevronLeft, ChevronRight, Clapperboard, ExternalLink, Heart, Play, Plus, Share2, Star, X } from 'lucide-react'
import { PosterCard, type MediaItem } from '@/components/reel-demo'

type MediaType = 'movie' | 'tv'
type LibraryStatus = 'Planned' | 'In progress' | 'Completed' | 'Dropped' | 'On hold'
type CastMember = { name: string; character: string; image: string }
type Episode = { number: number; title: string; date: string; runtime: string; synopsis: string; image: string }
type DetailItem = {
  slug: string
  title: string
  originalTitle: string
  tagline: string
  overview: string
  backdrop: string
  poster: string
  genres: string[]
  year: string
  runtime?: string
  seasons?: number
  episodeCount?: number
  rating: string
  votes: string
  certification: string
  language: string
  budget: string
  networks: string[]
  providers: string[]
  cast: CastMember[]
  reviews: { author: string; date: string; rating: string; body: string }[]
  inLibrary: boolean
  libraryStatus?: LibraryStatus
  progress?: { season: number; episode: number; seasonEpisodes: number }
  seasonsData?: { number: number; name: string; episodes: Episode[] }[]
}

const cast: CastMember[] = [
  { name: 'Timothée Chalamet', character: 'Paul Atreides', image: 'photo-1500648767791-00dcc994a43e' },
  { name: 'Zendaya', character: 'Chani', image: 'photo-1534528741775-53994a69daeb' },
  { name: 'Rebecca Ferguson', character: 'Lady Jessica', image: 'photo-1544005313-94ddf0286df2' },
  { name: 'Javier Bardem', character: 'Stilgar', image: 'photo-1506794778202-cad84cf45f1d' },
  { name: 'Florence Pugh', character: 'Princess Irulan', image: 'photo-1531123897727-8f129e1688ce' },
  { name: 'Austin Butler', character: 'Feyd-Rautha', image: 'photo-1507003211169-0a1dd7228f2d' },
]

const dune: DetailItem = {
  slug: 'dune-part-two', title: 'Dune: Part Two', originalTitle: 'Dune: Part Two', tagline: 'Long live the fighters.',
  overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. As the future of Arrakis hangs in the balance, Paul must choose between the love of his life and the fate of the universe.',
  backdrop: 'photo-1462331940025-496dfbfc7564', poster: 'photo-1485846234645-a62644f84728', genres: ['Science Fiction', 'Adventure', 'Drama'], year: '2024', runtime: '2h 47m', rating: '8.6', votes: '12.8K', certification: 'PG-13', language: 'English', budget: '$190M',
  networks: [], providers: ['Max', 'Prime Video', 'Apple TV'], cast, inLibrary: true, libraryStatus: 'In progress',
  reviews: [
    { author: 'Maya Chen', date: 'Mar 8, 2024', rating: '9.0', body: 'A monumental piece of filmmaking that makes every frame feel like it belongs on the biggest screen possible.' },
    { author: 'Jordan Lee', date: 'Mar 5, 2024', rating: '8.5', body: 'Patient, immense, and genuinely moving. The world-building is extraordinary without losing sight of the people at its center.' },
  ],
}

const pastLives: DetailItem = {
  ...dune, slug: 'past-lives', title: 'Past Lives', originalTitle: 'Past Lives', tagline: 'Some lives are connected across time.',
  overview: 'Two deeply connected childhood friends are wrested apart after one family emigrates from South Korea. Decades later, they reunite in New York for one fateful week as they confront destiny, love, and the choices that make a life.',
  backdrop: 'photo-1485846234645-a62644f84728', poster: 'photo-1517604931442-7e0c8ed2963c', genres: ['Drama', 'Romance'], year: '2023', runtime: '1h 46m', rating: '7.9', votes: '2.4K', certification: 'PG-13', budget: '$12M',
  cast: [
    { name: 'Greta Lee', character: 'Nora', image: 'photo-1534528741775-53994a69daeb' },
    { name: 'Teo Yoo', character: 'Hae Sung', image: 'photo-1500648767791-00dcc994a43e' },
    { name: 'John Magaro', character: 'Arthur', image: 'photo-1506794778202-cad84cf45f1d' },
  ],
  inLibrary: false, libraryStatus: undefined, providers: ['Paramount+', 'Prime Video', 'Apple TV'],
}

const bear: DetailItem = {
  ...dune, slug: 'the-bear', title: 'The Bear', originalTitle: 'The Bear', tagline: 'Every second counts.',
  overview: 'A young chef from the fine dining world returns to Chicago to run his family’s sandwich shop. As he fights to transform the kitchen and himself, the people around him become a family of their own.',
  backdrop: 'photo-1517604931442-7e0c8ed2963c', poster: 'photo-1500530855697-b586d89ba3ee', genres: ['Comedy', 'Drama'], year: '2022', runtime: undefined, seasons: 4, episodeCount: 38, rating: '8.6', votes: '3.1K', certification: 'TV-MA', language: 'English', budget: '—', networks: ['FX', 'Hulu'], providers: ['Hulu', 'Disney+'],
  cast: [
    { name: 'Jeremy Allen White', character: 'Carmy Berzatto', image: 'photo-1500648767791-00dcc994a43e' },
    { name: 'Ayo Edebiri', character: 'Sydney Adamu', image: 'photo-1534528741775-53994a69daeb' },
    { name: 'Ebon Moss-Bachrach', character: 'Richie Jerimovich', image: 'photo-1506794778202-cad84cf45f1d' },
    { name: 'Abby Elliott', character: 'Natalie Berzatto', image: 'photo-1544005313-94ddf0286df2' },
    { name: 'Lionel Boyce', character: 'Marcus Brooks', image: 'photo-1507003211169-0a1dd7228f2d' },
    { name: 'Liza Colón-Zayas', character: 'Tina Marrero', image: 'photo-1531123897727-8f129e1688ce' },
  ],
  inLibrary: true, libraryStatus: 'In progress', progress: { season: 2, episode: 3, seasonEpisodes: 10 },
  seasonsData: [
    { number: 1, name: 'Season 1', episodes: [
      { number: 1, title: 'System', date: 'Jun 23, 2022', runtime: '28m', synopsis: 'Carmy returns home to run the family sandwich shop and finds a kitchen in chaos.', image: 'photo-1517604931442-7e0c8ed2963c' },
      { number: 2, title: 'Hands', date: 'Jun 23, 2022', runtime: '29m', synopsis: 'Carmy tries to teach the crew a new way of working as everyone pushes back.', image: 'photo-1518709268805-4e9042af9f23' },
      { number: 3, title: 'Brigade', date: 'Jun 23, 2022', runtime: '27m', synopsis: 'A surprise visitor sends the kitchen into a scramble during the lunch rush.', image: 'photo-1478720568477-152d9b164e26' },
    ] },
    { number: 2, name: 'Season 2', episodes: [
      { number: 1, title: 'Beef', date: 'Jun 22, 2023', runtime: '30m', synopsis: 'The team begins to imagine what the restaurant could become, one big idea at a time.', image: 'photo-1519608487953-e999c86e7455' },
      { number: 2, title: 'Pasta', date: 'Jun 22, 2023', runtime: '29m', synopsis: 'Sydney and Carmy start building a menu while the crew starts rebuilding the space.', image: 'photo-1518709268805-4e9042af9f23' },
      { number: 3, title: 'Sundae', date: 'Jun 29, 2023', runtime: '31m', synopsis: 'A day of research takes Sydney across the city in search of inspiration.', image: 'photo-1485846234645-a62644f84728' },
    ] },
  ],
  reviews: dune.reviews,
}

const details: Record<MediaType, Record<string, DetailItem>> = {
  movie: { [dune.slug]: dune, [pastLives.slug]: pastLives },
  tv: { [bear.slug]: bear },
}

const recommendations: Record<MediaType, MediaItem[]> = {
  movie: [
    { title: 'Interstellar', year: '2014', source: 'TMDb', image: 'photo-1534796636912-3b95b3ab5986', rating: '8.7', slug: 'interstellar' },
    { title: 'The Batman', year: '2022', source: 'TMDb', image: 'photo-1509347528160-9a9e33742cdb', rating: '7.8', slug: 'the-batman' },
    { title: 'Past Lives', year: '2023', source: 'TMDb', image: 'photo-1485846234645-a62644f84728', rating: '7.9', slug: 'past-lives' },
    { title: 'The Northman', year: '2022', source: 'TMDb', image: 'photo-1475274047050-1d0c0975c63e', rating: '7.0', slug: 'the-northman' },
    { title: 'Everything Everywhere', year: '2022', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '7.8', slug: 'everything-everywhere' },
  ],
  tv: [
    { title: 'Succession', year: '2018', source: 'TMDb', image: 'photo-1500530855697-b586d89ba3ee', rating: '8.9', slug: 'succession' },
    { title: 'Severance', year: '2022', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '8.7', slug: 'severance' },
    { title: 'The Last of Us', year: '2023', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '8.7', slug: 'the-last-of-us' },
    { title: 'Dark', year: '2017', source: 'TMDb', image: 'photo-1534796636912-3b95b3ab5986', rating: '8.7', slug: 'dark' },
    { title: 'The White Lotus', year: '2021', source: 'TMDb', image: 'photo-1533105079780-92b9be482077', rating: '8.0', slug: 'the-white-lotus' },
  ],
}

const statusOptions: LibraryStatus[] = ['Planned', 'In progress', 'Completed', 'Dropped', 'On hold']
const statusColors: Record<LibraryStatus, string> = {
  Planned: 'bg-slate-400/15 text-slate-200 border-slate-200/10',
  'In progress': 'bg-sky-400/15 text-sky-200 border-sky-200/10',
  Completed: 'bg-emerald-400/15 text-emerald-200 border-emerald-200/10',
  Dropped: 'bg-rose-400/15 text-rose-200 border-rose-200/10',
  'On hold': 'bg-amber-400/15 text-amber-200 border-amber-200/10',
}

function PosterImage({ image, title, className = '' }: { image: string; title: string; className?: string }) {
  return <img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=1000&q=88`} alt={title} className={className} />
}

function LoadingState() {
  return <div aria-label="Loading title details" aria-busy="true" className="min-h-screen animate-pulse bg-[#090911] text-white">
    <div className="h-[70vh] min-h-[560px] bg-white/[.04]" />
    <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex flex-col gap-4"><div className="h-10 w-2/3 rounded-xl bg-white/[.07]"/><div className="h-4 w-1/3 rounded bg-white/[.06]"/><div className="h-24 w-full rounded-2xl bg-white/[.05]"/></div>
      <div className="h-80 rounded-2xl bg-white/[.05]"/>
    </div>
  </div>
}

export function MediaNotFound() {
  return <main className="flex min-h-screen flex-col items-center justify-center bg-[#090911] px-6 text-center text-white"><span className="mb-4 text-xs uppercase tracking-[.24em] text-white/40">TMDb title</span><h1 className="text-3xl font-semibold tracking-tight">We couldn&apos;t find that title</h1><p className="mt-3 max-w-md text-sm leading-6 text-white/50">It may have been removed, or the link may be out of date.</p><a href="/" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/80 transition hover:bg-white/10"><ArrowLeft size={15}/> Back to discovery</a></main>
}

function StatusBadgeButton({ value, onChange }: { value: LibraryStatus; onChange: (status: LibraryStatus) => void }) {
  const [open, setOpen] = useState(false)
  return <div className="relative">
    <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition hover:brightness-125 ${statusColors[value]}`}><span className="size-1.5 rounded-full bg-current"/>{value}<ChevronDown size={14}/></button>
    {open && <div role="menu" aria-label="Choose library status" className="absolute left-0 top-[calc(100%+8px)] z-30 min-w-44 rounded-2xl border border-white/10 bg-[#171621] p-1.5 shadow-2xl shadow-black/40">{statusOptions.map((status) => <button type="button" role="menuitem" key={status} onClick={() => { onChange(status); setOpen(false) }} className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs text-white/75 transition hover:bg-white/10 hover:text-white">{status}{status === value && <Check size={14} className="text-emerald-300"/>}</button>)}</div>}
  </div>
}

function CastRow({ castItems }: { castItems: CastMember[] }) {
  return <div className="no-scrollbar flex gap-5 overflow-x-auto pb-3">
    {castItems.map((member) => <article key={member.name} className="w-[104px] shrink-0 text-center"><div className="mx-auto size-[76px] overflow-hidden rounded-full border border-white/10 bg-white/5"><PosterImage image={member.image} title={member.name} className="size-full object-cover" /></div><h3 className="mt-3 truncate text-xs font-medium text-white/85">{member.name}</h3><p className="mt-1 truncate text-[10px] text-white/40">{member.character}</p></article>)}
  </div>
}

function EpisodeList({ seasonsData, initialSeason }: { seasonsData: NonNullable<DetailItem['seasonsData']>; initialSeason?: number }) {
  const [expandedSeason, setExpandedSeason] = useState(initialSeason ?? seasonsData[0]?.number ?? 1)
  return <div className="flex flex-col gap-3">{seasonsData.map((season) => <section key={season.number} className="overflow-hidden rounded-2xl border border-white/[.08] bg-white/[.025]">
    <button type="button" aria-expanded={expandedSeason === season.number} onClick={() => setExpandedSeason(expandedSeason === season.number ? 0 : season.number)} className="flex w-full items-center justify-between px-4 py-4 text-left"><span><span className="block text-sm font-medium text-white/90">{season.name}</span><span className="mt-1 block text-[11px] text-white/40">{season.episodes.length} featured episodes</span></span><ChevronDown size={16} className={`text-white/45 transition ${expandedSeason === season.number ? 'rotate-180' : ''}`}/></button>
    {expandedSeason === season.number && <div className="border-t border-white/[.07] px-4">{season.episodes.map((episode) => <article key={episode.number} className="flex gap-4 border-b border-white/[.06] py-4 last:border-0"><div className="relative h-[74px] w-[118px] shrink-0 overflow-hidden rounded-xl bg-white/5"><PosterImage image={episode.image} title={`${season.name}, episode ${episode.number}`} className="size-full object-cover"/><span className="absolute bottom-1.5 left-1.5 rounded-md bg-black/70 px-1.5 py-0.5 text-[9px] text-white/80">E{episode.number}</span></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="truncate text-xs font-semibold text-white/85">{episode.title}</h3><span className="text-[10px] text-white/35">{episode.runtime}</span></div><p className="mt-1 line-clamp-2 text-[11px] leading-5 text-white/45">{episode.synopsis}</p><p className="mt-1 text-[10px] text-white/30">{episode.date}</p></div></article>)}</div>}
  </section>)}</div>
}

function DetailTabs({ item, mediaType }: { item: DetailItem; mediaType: MediaType }) {
  const [activeTab, setActiveTab] = useState<'Overview' | 'Cast' | 'Seasons' | 'Reviews'>('Overview')
  const tabs: ('Overview' | 'Cast' | 'Seasons' | 'Reviews')[] = ['Overview', 'Cast', ...(mediaType === 'tv' ? ['Seasons' as const] : []), 'Reviews']
  return <section>
    <div role="tablist" aria-label="Title information" className="no-scrollbar flex gap-6 overflow-x-auto border-b border-white/[.08]">
      {tabs.map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} key={tab} onClick={() => setActiveTab(tab)} className={`relative shrink-0 pb-4 text-sm transition ${activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/75'}`}>{tab}{activeTab === tab && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-violet-300"/>}</button>)}
    </div>
    <div role="tabpanel" className="pt-6">
      {activeTab === 'Overview' && <div className="flex flex-col gap-8"><div><h2 className="mb-3 text-lg font-semibold">Story</h2><p className="max-w-3xl text-sm leading-7 text-white/60">{item.overview}</p></div><div><div className="mb-4 flex items-end justify-between"><div><h2 className="text-lg font-semibold">Cast &amp; crew</h2><p className="mt-1 text-xs text-white/40">The people behind the story</p></div><button type="button" onClick={() => setActiveTab('Cast')} className="text-xs text-white/45 transition hover:text-white">Full cast <span aria-hidden="true">→</span></button></div><CastRow castItems={item.cast.slice(0, 5)} /></div></div>}
      {activeTab === 'Cast' && <div className="flex flex-col gap-5"><div><h2 className="text-lg font-semibold">Cast &amp; crew</h2><p className="mt-1 text-xs text-white/40">A few familiar faces from this title</p></div><CastRow castItems={item.cast} /></div>}
      {activeTab === 'Seasons' && mediaType === 'tv' && item.seasonsData && <div className="flex flex-col gap-5"><div><h2 className="text-lg font-semibold">Episodes</h2><p className="mt-1 text-xs text-white/40">Browse episodes by season</p></div><EpisodeList seasonsData={item.seasonsData} initialSeason={item.progress?.season}/></div>}
      {activeTab === 'Reviews' && <div className="flex flex-col gap-4"><div className="mb-1"><h2 className="text-lg font-semibold">Audience reviews</h2><p className="mt-1 text-xs text-white/40">A few thoughts from the community</p></div>{item.reviews.map((review) => <article key={review.author} className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5"><div className="flex items-center justify-between gap-3"><div><h3 className="text-sm font-medium text-white/85">{review.author}</h3><p className="mt-1 text-[10px] text-white/35">{review.date}</p></div><span className="inline-flex items-center gap-1 text-xs text-amber-200"><Star size={13} fill="currentColor"/>{review.rating}</span></div><p className="mt-4 text-sm leading-6 text-white/55">{review.body}</p></article>)}</div>}
    </div>
  </section>
}

function LibraryProgress({ item, season, episode, seasonEpisodes, onSeasonChange, onEpisodeChange }: { item: DetailItem; season: number; episode: number; seasonEpisodes: number; onSeasonChange: (value: number) => void; onEpisodeChange: (value: number) => void }) {
  if (item.seasons === undefined) return null
  const progress = Math.round((episode / seasonEpisodes) * 100)
  return <section aria-label="Series progress" className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-xl"><div className="mb-3 flex items-center justify-between"><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/45">Your progress</p><p className="text-[10px] text-white/45">{progress}%</p></div><div className="mb-4 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-violet-300 transition-all" style={{ width: `${progress}%` }}/></div><div className="flex flex-wrap items-center gap-4 text-xs text-white/70"><div className="flex items-center gap-2"><span className="text-[10px] text-white/40">Season</span><button type="button" aria-label="Previous season" onClick={() => onSeasonChange(Math.max(1, season - 1))} className="flex size-7 items-center justify-center rounded-full border border-white/10 hover:bg-white/10"><ChevronLeft size={13}/></button><span className="min-w-4 text-center">{season}</span><button type="button" aria-label="Next season" onClick={() => onSeasonChange(Math.min(item.seasons ?? season, season + 1))} className="flex size-7 items-center justify-center rounded-full border border-white/10 hover:bg-white/10"><ChevronRight size={13}/></button></div><div className="flex items-center gap-2"><span className="text-[10px] text-white/40">Episode</span><button type="button" aria-label="Previous episode" onClick={() => onEpisodeChange(Math.max(1, episode - 1))} className="flex size-7 items-center justify-center rounded-full border border-white/10 hover:bg-white/10"><ChevronLeft size={13}/></button><span className="min-w-8 text-center">{episode} / {seasonEpisodes}</span><button type="button" aria-label="Next episode" onClick={() => onEpisodeChange(Math.min(seasonEpisodes, episode + 1))} className="flex size-7 items-center justify-center rounded-full border border-white/10 hover:bg-white/10"><ChevronRight size={13}/></button></div></div></section>
}

function DetailsSidebar({ item, mediaType }: { item: DetailItem; mediaType: MediaType }) {
  const rows = [
    ['Original title', item.originalTitle], ['Status', mediaType === 'movie' ? 'Released' : 'Returning series'], ['Language', item.language], ['Budget', item.budget], ...(mediaType === 'tv' ? [['Seasons', String(item.seasons ?? 0)], ['Episodes', String(item.episodeCount ?? 0)], ['Networks', item.networks.join(', ')]] : []),
  ]
  return <aside className="flex flex-col gap-5 lg:pt-1">
    <div className="mx-auto w-[min(62%,240px)] overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] shadow-2xl shadow-black/20 lg:mx-0 lg:w-full"><PosterImage image={item.poster} title={`${item.title} poster`} className="aspect-[2/3] w-full object-cover"/><div className="flex items-center justify-between px-4 py-3"><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/45">TMDb</span><span className="inline-flex items-center gap-1 text-xs text-amber-200"><Star size={13} fill="currentColor"/>{item.rating}</span></div></div>
    <section className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5"><h2 className="mb-4 text-sm font-semibold">Details</h2><dl className="flex flex-col gap-4">{rows.map(([label, value]) => <div key={label} className="flex flex-col gap-1"><dt className="text-[10px] uppercase tracking-[.13em] text-white/35">{label}</dt><dd className="break-words text-xs leading-5 text-white/75">{value}</dd></div>)}</dl></section>
    <section className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5"><div className="mb-4 flex items-center justify-between"><h2 className="text-sm font-semibold">Where to watch</h2><span className="text-[9px] text-white/30">PLACEHOLDER</span></div><div className="flex flex-wrap gap-2">{item.providers.map((provider, index) => <span key={provider} role="img" aria-label={provider} title={provider} className={`flex size-11 items-center justify-center rounded-xl border border-white/10 text-[10px] font-bold text-white/80 ${index === 0 ? 'bg-gradient-to-br from-blue-600/40 to-violet-600/40' : index === 1 ? 'bg-gradient-to-br from-sky-400/30 to-cyan-700/40' : 'bg-gradient-to-br from-slate-500/30 to-slate-800/50'}`}>{provider === 'Prime Video' ? 'prime' : provider === 'Apple TV' ? 'tv+' : provider === 'Paramount+' ? 'P+' : provider === 'Disney+' ? 'D+' : provider.slice(0, 2).toUpperCase()}</span>)}</div><p className="mt-3 text-[10px] leading-4 text-white/35">Streaming availability is a visual placeholder.</p></section>
  </aside>
}

export function MediaDetailPage({ media_type, slug }: { media_type: MediaType; slug: string }) {
  const item = details[media_type][slug]
  const [loading, setLoading] = useState(true)
  const [libraryStatus, setLibraryStatus] = useState<LibraryStatus | null>(item?.inLibrary ? item.libraryStatus ?? 'Planned' : null)
  const [addMenuOpen, setAddMenuOpen] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [favorite, setFavorite] = useState(false)
  const [shareNotice, setShareNotice] = useState('')
  const [season, setSeason] = useState(item?.progress?.season ?? 1)
  const [episode, setEpisode] = useState(item?.progress?.episode ?? 1)
  const [activeSeasonEpisodes, setActiveSeasonEpisodes] = useState(item?.progress?.seasonEpisodes ?? 10)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 360)
    return () => window.clearTimeout(timer)
  }, [])

  if (loading) return <LoadingState />
  if (!item) return <MediaNotFound />

  const addToLibrary = (status: LibraryStatus) => setLibraryStatus(status)
  const shareTitle = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setShareNotice('Link copied')
      window.setTimeout(() => setShareNotice(''), 1800)
    } catch {
      setShareNotice('Copy this page link to share')
      window.setTimeout(() => setShareNotice(''), 2400)
    }
  }
  const changeSeason = (value: number) => {
    setSeason(value)
    setEpisode(1)
    setActiveSeasonEpisodes(item.seasonsData?.find((seasonItem) => seasonItem.number === value)?.episodes.length ?? 10)
  }

  return <div className="min-h-screen bg-[#090911] text-white selection:bg-violet-300/30">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[76px] flex-col items-center border-r border-white/[0.08] bg-[#0b0b14]/75 py-6 backdrop-blur-2xl md:flex"><a href="/" aria-label="Reel home" className="mb-10 grid size-9 grid-cols-2 gap-[3px] rounded-xl bg-white/10 p-2">{[0,1,2,3].map((dot) => <span key={dot} className="rounded-[2px] bg-gradient-to-br from-white to-violet-300"/>)}</a><a href={media_type === 'movie' ? '/category/movies' : '/category/series'} aria-label="Back to category" className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[.12] text-white/80" title={media_type === 'movie' ? 'Movies' : 'Series'}><Clapperboard size={18}/></a></aside>
    <header className="fixed left-0 right-0 top-0 z-20 flex h-[76px] items-center justify-between px-5 md:left-[76px] md:px-10"><a href="/" className="text-lg font-bold tracking-[-.07em] md:hidden">reel<span className="text-violet-300">.</span></a><a href={media_type === 'movie' ? '/category/movies' : '/category/series'} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3.5 py-2 text-xs text-white/65 backdrop-blur-lg transition hover:bg-white/10 hover:text-white"><ArrowLeft size={14}/><span>{media_type === 'movie' ? 'Movies' : 'Series'}</span></a></header>
    <main className="md:ml-[76px]">
      <section className="relative isolate flex min-h-[680px] h-[70svh] max-h-[900px] items-end overflow-hidden pb-12 pt-28 sm:min-h-[720px] md:pb-14 lg:min-h-[700px]">
        <PosterImage image={item.backdrop} title="" className="absolute inset-0 -z-30 size-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#090911_0%,rgba(9,9,17,.96)_24%,rgba(16,14,34,.82)_48%,rgba(15,14,31,.3)_100%)]" />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(0deg,#090911_0%,rgba(9,9,17,.25)_35%,rgba(9,9,17,.16)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(94,74,170,.2),transparent_48%)]" />
        <div className="film-grain pointer-events-none absolute inset-0 -z-10 opacity-[.13]" />
        <div className="w-full px-6 md:px-10 lg:px-[5vw]"><div className="max-w-[680px]">
          <div className="mb-5 flex flex-wrap gap-2">{item.genres.map((genre) => <span key={genre} className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[10px] font-medium text-white/75 backdrop-blur-md">{genre}</span>)}</div>
          <h1 className="max-w-[760px] text-[clamp(3rem,7vw,6.9rem)] font-black leading-[.9] tracking-[-.075em] text-white">{item.title}</h1>
          <p className="mt-4 text-base italic text-white/60 sm:text-lg">“{item.tagline}”</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-white/70"><span>{item.year}</span><span className="size-1 rounded-full bg-white/35"/><span>{media_type === 'movie' ? item.runtime : `${item.seasons} seasons · ${item.episodeCount} episodes`}</span><span className="size-1 rounded-full bg-white/35"/><span className="rounded-md border border-white/30 px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-white/85">{item.certification}</span><span className="size-1 rounded-full bg-white/35"/><span className="inline-flex items-center gap-1 text-amber-200"><Star size={14} fill="currentColor"/>{item.rating}<span className="ml-0.5 text-white/40">({item.votes} votes)</span></span></div>
          <p className="mt-5 line-clamp-3 max-w-[600px] text-sm leading-6 text-white/65">{item.overview}</p>
          <div className="relative mt-7 flex flex-wrap items-center gap-3">
            {libraryStatus ? <StatusBadgeButton value={libraryStatus} onChange={setLibraryStatus}/> : <div className="relative"><button type="button" aria-haspopup="menu" aria-expanded={addMenuOpen} onClick={() => setAddMenuOpen(!addMenuOpen)} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111018] transition hover:bg-white/85"><Plus size={16}/> Add to library <ChevronDown size={14}/></button><div role="menu" aria-label="Choose library status" className={`absolute left-0 top-[calc(100%+8px)] z-30 min-w-44 rounded-2xl border border-white/10 bg-[#171621] p-1.5 shadow-2xl shadow-black/40 ${addMenuOpen ? '' : 'hidden'}`}>{statusOptions.map((status) => <button type="button" role="menuitem" key={status} onClick={() => { addToLibrary(status); setAddMenuOpen(false) }} className="flex w-full items-center rounded-xl px-3 py-2.5 text-left text-xs text-white/75 transition hover:bg-white/10 hover:text-white">{status}</button>)}</div></div>}
            <button type="button" onClick={() => setTrailerOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[.04] px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/10"><Play size={15} fill="currentColor"/> Watch trailer</button>
            <button type="button" aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'} aria-pressed={favorite} onClick={() => setFavorite(!favorite)} className={`flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[.07] text-white/80 shadow-lg backdrop-blur-xl transition hover:bg-white/15 ${favorite ? 'text-rose-300' : ''}`}><Heart size={17} fill={favorite ? 'currentColor' : 'none'}/></button>
            <button type="button" aria-label="Share title" onClick={shareTitle} className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[.07] text-white/80 shadow-lg backdrop-blur-xl transition hover:bg-white/15"><Share2 size={16}/></button>
            {shareNotice && <span role="status" className="absolute right-0 top-full mt-2 rounded-lg border border-white/10 bg-[#171621] px-3 py-2 text-[11px] text-white/75">{shareNotice}</span>}
          </div>
          {libraryStatus && item.seasons !== undefined && <LibraryProgress item={item} season={season} episode={episode} seasonEpisodes={activeSeasonEpisodes} onSeasonChange={changeSeason} onEpisodeChange={setEpisode}/ >}
        </div></div>
      </section>
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 pb-16 pt-9 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12 lg:px-12 xl:px-[5vw]">
        <div className="min-w-0"><DetailTabs item={item} mediaType={media_type}/></div>
        <DetailsSidebar item={item} mediaType={media_type}/>
      </div>
      <section className="mx-auto max-w-[1500px] overflow-hidden px-5 pb-16 sm:px-8 lg:px-12 xl:px-[5vw]"><div className="mb-5 flex items-end justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-violet-200/65">Keep exploring</p><h2 className="mt-2 text-xl font-semibold tracking-tight">More like this</h2></div><a href={media_type === 'movie' ? '/category/movies' : '/category/series'} className="text-xs text-white/45 transition hover:text-white">Browse all <span aria-hidden="true">→</span></a></div><div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">{recommendations[media_type].map((recommendation) => <PosterCard key={recommendation.slug} item={recommendation} mediaType={media_type}/>)}</div></section>
    </main>
    {trailerOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md" onMouseDown={(event) => { if (event.target === event.currentTarget) setTrailerOpen(false) }}><section role="dialog" aria-modal="true" aria-labelledby="trailer-title" className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#111019] shadow-2xl"><header className="flex items-center justify-between border-b border-white/[.08] px-5 py-4 sm:px-7"><div><h2 id="trailer-title" className="text-sm font-semibold text-white">{item.title} <span className="font-normal text-white/45">— Official trailer</span></h2><p className="mt-1 text-[10px] text-white/35">TMDb video preview</p></div><button type="button" aria-label="Close trailer" onClick={() => setTrailerOpen(false)} className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[.04] text-white/65 transition hover:bg-white/10 hover:text-white"><X size={16}/></button></header><div className="relative flex aspect-video items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(65,57,105,.55),rgba(5,5,10,1)_72%)]"><div className="absolute inset-0 film-grain opacity-[.1]"/><div className="relative flex flex-col items-center gap-4 text-center"><button type="button" aria-label="Trailer embed placeholder" className="flex size-16 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-[0_0_48px_rgba(145,120,255,.2)] backdrop-blur-xl"><Play size={23} fill="currentColor"/></button><p className="text-xs text-white/55">Trailer embed placeholder</p><p className="text-[10px] text-white/30">Connect a TMDb video source to play this trailer.</p></div></div></section></div>}
  </div>
}
