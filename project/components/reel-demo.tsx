'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Bookmark, BookOpen, Check, ChevronLeft, ChevronRight, Clapperboard, Film, Heart, Home, Library, ListFilter, Plus, Search, Sparkles, Tv } from 'lucide-react'

export type MediaItem = { title: string; year: string; source: string; image: string; rating: string; slug: string }

const mock = {
  nav: [
    { label: 'Home', icon: Home }, { label: 'Movies', icon: Film }, { label: 'Series', icon: Tv },
    { label: 'Anime', icon: Sparkles }, { label: 'Manga', icon: BookOpen }, { label: 'Library', icon: Library },
  ],
  heroes: [
    { title: 'JOHN WICK', subtitle: 'Chapter 3 – Parabellum (2019)', release: 'May, 17', genres: 'action, thriller', synopsis: 'With a $14 million price tag on his head, the legendary hitman is on the run. Every assassin in the city wants a piece of the bounty.', image: 'photo-1519608487953-e999c86e7455', poster: 'photo-1517604931442-7e0c8ed2963c' },
    { title: 'BLADE RUNNER 2049', subtitle: 'The future is not what it used to be (2017)', release: 'October, 06', genres: 'sci-fi, mystery', synopsis: 'A new blade runner unearths a long-buried secret that has the potential to plunge what remains of society into chaos.', image: 'photo-1534796636912-3b95b3ab5986', poster: 'photo-1534447677768-be436bb09401' },
    { title: 'THE BATMAN', subtitle: 'Unmask the truth (2022)', release: 'March, 04', genres: 'crime, thriller', synopsis: 'When a sadistic killer leaves a trail of cryptic clues, Batman is drawn into the underworld to uncover the truth about Gotham City.', image: 'photo-1519608487953-e999c86e7455', poster: 'photo-1509347528160-9a9e33742cdb' },
    { title: 'DUNE: PART TWO', subtitle: 'Long live the fighters (2024)', release: 'March, 01', genres: 'sci-fi, adventure', synopsis: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', image: 'photo-1462331940025-496dfbfc7564', poster: 'photo-1485846234645-a62644f84728' },
    { title: 'NO TIME TO DIE', subtitle: 'The mission that changes everything (2021)', release: 'October, 08', genres: 'action, adventure', synopsis: 'James Bond has left active service, but his quiet life is short-lived when an old friend arrives with a mission that changes everything.', image: 'photo-1475274047050-1d0c0975c63e', poster: 'photo-1478720568477-152d9b164e26' },
  ],
  trendingMovies: [
    { title: 'Past Lives', year: '2023', source: 'TMDb', image: 'photo-1485846234645-a62644f84728', rating: '7.9', slug: 'past-lives' },
    { title: 'The Batman', year: '2022', source: 'TMDb', image: 'photo-1509347528160-9a9e33742cdb', rating: '7.8', slug: 'the-batman' },
    { title: 'Dune: Part Two', year: '2024', source: 'TMDb', image: 'photo-1462331940025-496dfbfc7564', rating: '8.6', slug: 'dune-part-two' },
    { title: 'Perfect Days', year: '2023', source: 'TMDb', image: 'photo-1478720568477-152d9b164e26', rating: '7.9', slug: 'perfect-days' },
    { title: 'Interstellar', year: '2014', source: 'TMDb', image: 'photo-1534796636912-3b95b3ab5986', rating: '8.7', slug: 'interstellar' },
    { title: 'The Zone of Interest', year: '2023', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '7.4', slug: 'the-zone-of-interest' },
    { title: 'The Grand Budapest Hotel', year: '2014', source: 'TMDb', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.1', slug: 'grand-budapest-hotel' },
    { title: 'Everything Everywhere', year: '2022', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '7.8', slug: 'everything-everywhere' },
    { title: 'The Northman', year: '2022', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '7.0', slug: 'the-northman' },
  ] satisfies MediaItem[],
  popularSeries: [
    { title: 'The Bear', year: '2022', source: 'TMDb', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.6', slug: 'the-bear' },
    { title: 'The Last of Us', year: '2023', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '8.7', slug: 'the-last-of-us' },
    { title: 'Severance', year: '2022', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '8.7', slug: 'severance' },
    { title: 'Succession', year: '2018', source: 'TMDb', image: 'photo-1500530855697-b586d89ba3ee', rating: '8.9', slug: 'succession' },
    { title: 'The White Lotus', year: '2021', source: 'TMDb', image: 'photo-1533105079780-92b9be482077', rating: '8.0', slug: 'the-white-lotus' },
    { title: 'Dark', year: '2017', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '8.7', slug: 'dark' },
    { title: 'Shōgun', year: '2024', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '8.6', slug: 'shogun' },
    { title: 'The Queen’s Gambit', year: '2020', source: 'TMDb', image: 'photo-1485846234645-a62644f84728', rating: '8.5', slug: 'queens-gambit' },
  ] satisfies MediaItem[],
  topAnime: [
    { title: 'Jujutsu Kaisen', year: '2020', source: 'MAL', image: '/images/jujutsu-cover.png', rating: '8.5', slug: 'jujutsu-kaisen' },
    { title: 'Your Name', year: '2016', source: 'MAL', image: 'photo-1534447677768-be436bb09401', rating: '8.8', slug: 'your-name' },
    { title: 'Demon Slayer', year: '2019', source: 'MAL', image: 'photo-1518709268805-4e9042af9f23', rating: '8.5', slug: 'demon-slayer' },
    { title: 'Vinland Saga', year: '2019', source: 'MAL', image: 'photo-1519608487953-e999c86e7455', rating: '8.8', slug: 'vinland-saga' },
    { title: 'Frieren', year: '2023', source: 'MAL', image: 'photo-1475274047050-1d0c0975c63e', rating: '9.3', slug: 'frieren' },
    { title: 'Haikyu!!', year: '2014', source: 'MAL', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.4', slug: 'haikyu' },
    { title: 'Spy x Family', year: '2022', source: 'MAL', image: 'photo-1485846234645-a62644f84728', rating: '8.3', slug: 'spy-family' },
    { title: 'Chainsaw Man', year: '2022', source: 'MAL', image: 'photo-1509347528160-9a9e33742cdb', rating: '8.5', slug: 'chainsaw-man' },
  ] satisfies MediaItem[],
  trendingManga: [
    { title: 'Berserk', year: '1989', source: 'MangaDex', image: '/images/berserk-cover.png', rating: '9.5', slug: 'berserk' },
    { title: 'One Piece', year: '1997', source: 'MangaDex', image: 'photo-1518709268805-4e9042af9f23', rating: '9.2', slug: 'one-piece' },
    { title: 'Blue Period', year: '2017', source: 'MangaDex', image: 'photo-1534447677768-be436bb09401', rating: '8.2', slug: 'blue-period' },
    { title: 'Vagabond', year: '1998', source: 'MangaDex', image: 'photo-1519608487953-e999c86e7455', rating: '9.3', slug: 'vagabond' },
    { title: 'Goodnight Punpun', year: '2007', source: 'MangaDex', image: 'photo-1485846234645-a62644f84728', rating: '9.0', slug: 'goodnight-punpun' },
    { title: 'Sakamoto Days', year: '2020', source: 'MangaDex', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.4', slug: 'sakamoto-days' },
    { title: 'Dandadan', year: '2021', source: 'MangaDex', image: 'photo-1462331940025-496dfbfc7564', rating: '8.7', slug: 'dandadan' },
    { title: 'The Apothecary Diaries', year: '2017', source: 'MangaDex', image: 'photo-1478720568477-152d9b164e26', rating: '8.8', slug: 'apothecary-diaries' },
  ] satisfies MediaItem[],
  continueWatching: [
    { title: 'Blue Eye Samurai', subtitle: 'Episode 7 / 8', status: 'In progress', progress: 78, image: 'photo-1518709268805-4e9042af9f23' },
    { title: 'Frieren: Beyond Journey’s End', subtitle: 'Episode 7 / 28', status: 'In progress', progress: 25, image: 'photo-1534447677768-be436bb09401' },
    { title: 'The Bear', subtitle: 'Episode 7 / 10', status: 'In progress', progress: 64, image: 'photo-1517604931442-7e0c8ed2963c' },
    { title: 'Vinland Saga', subtitle: 'Episode 7 / 24', status: 'On hold', progress: 31, image: 'photo-1509347528160-9a9e33742cdb' },
  ],
}

const posterUrl = (id: string) => id.startsWith('/') ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=85`
const backdropUrl = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=90`

function IconButton({ children, label, className = '', onClick }: { children: React.ReactNode; label: string; className?: string; onClick?: () => void }) {
  return <button aria-label={label} title={label} onClick={onClick} className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.09] text-white/80 shadow-lg backdrop-blur-xl transition hover:bg-white/20 hover:text-white ${className}`}>{children}</button>
}

function PillButton({ children, kind = 'secondary' }: { children: React.ReactNode; kind?: 'primary' | 'secondary' }) {
  return <button className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${kind === 'primary' ? 'bg-white text-[#12101a] hover:bg-white/85' : 'border border-white/30 bg-white/[0.04] text-white backdrop-blur-md hover:bg-white/10'}`}>{children}</button>
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = { Planned: 'bg-slate-400/15 text-slate-200', 'In progress': 'bg-sky-400/15 text-sky-200', Completed: 'bg-emerald-400/15 text-emerald-200', Dropped: 'bg-rose-400/15 text-rose-200', 'On hold': 'bg-amber-400/15 text-amber-200' }
  return <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${colors[status] ?? colors.Planned}`}>{status}</span>
}

export function PosterCard({ item, inLibrary = false, libraryStatus = 'Planned', compact = false, mediaType = 'movie', source }: { item: MediaItem; inLibrary?: boolean; libraryStatus?: string; compact?: boolean; mediaType?: 'movie' | 'tv'; source?: 'MAL' | 'MangaDex' }) {
  const [saved, setSaved] = useState(false)
  const detailSource = source ?? (item.source === 'MAL' || item.source === 'MangaDex' ? item.source : undefined)
  const href = detailSource ? `/entry/${detailSource === 'MAL' ? 'anime' : 'manga'}/${item.slug}` : `/title/${mediaType}/${item.slug}`
  return <article className={`group relative ${compact ? 'flex w-full items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3' : 'w-[142px] shrink-0 snap-start sm:w-[158px] lg:w-[174px]'}`}>
    <a href={href} aria-label={`${item.title}, ${item.year}, rated ${item.rating}`} className={`block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#090911] ${compact ? 'flex min-w-0 flex-1 items-center gap-4' : ''}`}>
      <div className={`relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/[0.08] bg-white/5 transition duration-300 group-hover:-translate-y-1 group-hover:scale-[1.025] group-hover:border-violet-300/45 group-hover:shadow-[0_12px_36px_-14px_rgba(154,111,255,.65)] ${compact ? 'w-16 shrink-0' : ''}`}>
        <img src={posterUrl(item.image)} alt={`${item.title} poster`} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/20" />
        <span className="absolute left-2.5 top-2.5 rounded-full border border-white/10 bg-black/45 px-2 py-1 text-[9px] font-semibold tracking-wide text-white/80 backdrop-blur-md">{item.source}</span>
        <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-xs font-semibold text-white"><span className="text-amber-300">★</span>{item.rating}</span>
        {inLibrary && !compact && <span className="absolute right-2 top-2"><StatusBadge status={libraryStatus} /></span>}
      </div>
      <div className={compact ? 'min-w-0 flex-1' : ''}><h3 className={`truncate text-[13px] font-semibold text-white/90 ${compact ? '' : 'mt-3'}`}>{item.title}</h3><p className="mt-0.5 text-xs text-white/40">{item.year}</p>{compact && inLibrary && <div className="mt-2"><StatusBadge status={libraryStatus} /></div>}</div>
    </a>
    {inLibrary ? <span aria-label={`${item.title} is in your library`} className="absolute bottom-2 right-2 inline-flex size-7 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-400/20 text-emerald-200"><Check size={14} /></span> : <form onSubmit={(event) => { event.preventDefault(); setSaved(!saved) }} className={`absolute right-2 ${compact ? 'top-1/2 -translate-y-1/2' : 'top-[calc(100%-68px)]'} z-10`}>
      <button type="submit" aria-label={saved ? `Remove ${item.title} from library` : `Add ${item.title} to library`} className="inline-flex size-8 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 focus-visible:opacity-100">{saved ? <Check size={15} /> : <Plus size={16} />}</button>
    </form>}
  </article>
}

function SectionHeader({ title, href }: { title: string; href: string }) {
  return <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold tracking-tight text-white md:text-xl">{title}</h2><a href={href} className="inline-flex items-center gap-1 text-xs font-medium text-white/45 transition hover:text-white">See all <ChevronRight size={14} /></a></div>
}

function PosterSkeletonRow() {
  return <div aria-label="Loading titles" className="flex gap-3 overflow-hidden" aria-busy="true">{Array.from({ length: 7 }, (_, i) => <div key={i} className="w-[142px] shrink-0 sm:w-[158px] lg:w-[174px]"><div className="aspect-[2/3] animate-pulse rounded-2xl bg-white/[0.07]"/><div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-white/[0.07]"/><div className="mt-2 h-2 w-1/3 animate-pulse rounded bg-white/[0.05]"/></div>)}</div>
}

function MediaRow({ title, href, items, loading, mediaType = 'movie' }: { title: string; href: string; items: MediaItem[]; loading: boolean; mediaType?: 'movie' | 'tv' }) {
  const rowRef = useRef<HTMLDivElement>(null)
  const scroll = (direction: number) => rowRef.current?.scrollBy({ left: direction * 460, behavior: 'smooth' })
  return <section id={href.slice(1)} className="group/row relative">
    <SectionHeader title={title} href={href}/>
    {loading ? <PosterSkeletonRow/> : <>
      <div ref={rowRef} aria-label={title} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 pr-6 sm:gap-4">
        {items.map((item) => <PosterCard key={item.slug} item={item} mediaType={mediaType}/>)}
      </div>
      <button aria-label={`Scroll ${title} left`} onClick={() => scroll(-1)} className="absolute -left-4 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#171621]/85 text-white opacity-0 shadow-xl backdrop-blur-xl transition hover:bg-white/20 group-hover/row:opacity-100 md:inline-flex"><ChevronLeft size={19}/></button>
      <button aria-label={`Scroll ${title} right`} onClick={() => scroll(1)} className="absolute -right-4 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#171621]/85 text-white opacity-0 shadow-xl backdrop-blur-xl transition hover:bg-white/20 group-hover/row:opacity-100 md:inline-flex"><ChevronRight size={19}/></button>
    </>}
  </section>
}

export default function ReelDemo() {
  const [active, setActive] = useState(0)
  const [previousHeroImage, setPreviousHeroImage] = useState(mock.heroes[0].image)
  const [heroFading, setHeroFading] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [favorite, setFavorite] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const fadeTimeout = useRef<number | null>(null)
  const filteredMovies = useMemo(() => mock.trendingMovies.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())), [query])
  const hero = mock.heroes[active]
  const changeHero = useCallback((next: number) => {
    if (next === active) return
    setPreviousHeroImage(mock.heroes[active].image)
    setActive(next)
    setHeroFading(true)
    if (fadeTimeout.current !== null) window.clearTimeout(fadeTimeout.current)
    fadeTimeout.current = window.setTimeout(() => setHeroFading(false), 850)
  }, [active])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => {
    const timer = window.setTimeout(() => changeHero((active + 1) % mock.heroes.length), 7000)
    return () => window.clearTimeout(timer)
  }, [active, changeHero])
  useEffect(() => () => { if (fadeTimeout.current !== null) window.clearTimeout(fadeTimeout.current) }, [])

  return <div className="min-h-screen bg-[#090911] text-white selection:bg-violet-400/30">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[76px] flex-col items-center border-r border-white/[0.08] bg-[#0b0b14]/75 py-6 backdrop-blur-2xl md:flex">
      <a href="#home" aria-label="Reel home" className="mb-10 grid size-9 grid-cols-2 gap-[3px] rounded-xl bg-white/10 p-2 shadow-[0_0_22px_rgba(152,113,255,.15)]">{[0,1,2,3].map((dot) => <span key={dot} className="rounded-[2px] bg-gradient-to-br from-white to-violet-300" />)}</a>
      <nav aria-label="Main navigation" className="flex flex-1 flex-col items-center gap-3">{mock.nav.map(({label, icon: Icon}) => <button key={label} onClick={() => setActive(0)} aria-label={label} title={label} className={`group relative flex size-11 items-center justify-center rounded-full transition ${label === 'Home' ? 'border border-white/15 bg-white/[0.16] text-white shadow-[0_0_20px_rgba(255,255,255,.06)]' : 'text-white/45 hover:bg-white/10 hover:text-white'}`}><Icon size={18} strokeWidth={1.7}/><span className="pointer-events-none absolute left-[calc(100%+12px)] whitespace-nowrap rounded-md border border-white/10 bg-[#171621] px-2.5 py-1.5 text-xs text-white opacity-0 shadow-xl transition group-hover:opacity-100">{label}</span></button>)}</nav>
      <IconButton label="Your profile" className="mt-5"><span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-300 to-fuchsia-500 text-[10px] font-bold text-[#17121c]">R</span></IconButton>
    </aside>
    <header className="fixed left-0 right-0 top-0 z-20 flex h-[76px] items-center justify-between px-5 md:left-[76px] md:px-10"><a href="#home" className="text-lg font-bold tracking-[-.07em] md:hidden">reel<span className="text-violet-300">.</span></a><div className={`ml-auto flex items-center gap-3 rounded-full border border-white/[0.1] bg-[#171621]/65 px-3 py-3 shadow-xl shadow-black/10 backdrop-blur-2xl transition-all md:w-full md:max-w-[420px] md:px-4 ${searchOpen ? 'w-full' : 'w-10'}`}><button aria-label="Open search" onClick={() => setSearchOpen(true)} className="shrink-0 text-white/45 transition hover:text-white"><Search size={17}/></button><input aria-label="Search movies, series, anime, manga" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search movies, series, anime, manga" className={`min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-white/35 ${searchOpen ? 'block' : 'hidden'} md:block`}/><button aria-label="Search filters" className="hidden text-white/45 transition hover:text-white md:block"><ListFilter size={16}/></button></div></header>
    <main id="home" className="min-h-screen pb-24 md:ml-[76px] md:pb-10">
      <section className="relative h-[100svh] min-h-[680px] overflow-hidden bg-[#0b0b1a]">
        <img src={backdropUrl(previousHeroImage)} alt="" aria-hidden="true" className={`absolute inset-0 size-full object-cover object-center transition-opacity duration-700 ${heroFading ? 'opacity-80' : 'opacity-0'}`} />
        <img key={hero.image} src={backdropUrl(hero.image)} alt="" aria-hidden="true" className="absolute inset-0 size-full animate-[backdrop-in_.85s_ease-out] object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0b1a_0%,rgba(16,13,39,.97)_24%,rgba(26,20,64,.82)_48%,rgba(21,17,42,.15)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#090911_0%,rgba(9,9,17,.12)_29%,rgba(9,9,17,.22)_100%)]" />
        <div className="absolute -left-36 top-[38%] size-[500px] rounded-full bg-[#6d4aa8]/25 blur-[140px]" />
        <div className="film-grain pointer-events-none absolute inset-0 opacity-[.13]" />
        <div key={hero.title} className="absolute inset-x-0 top-1/2 z-10 -translate-y-[42%] animate-[hero-in_.65s_ease-out] px-6 md:left-[9%] md:right-auto md:max-w-[650px] md:px-0">
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[.16em] text-white/70"><span>{hero.release}</span><span className="size-1 rounded-full bg-white/45"/><span>{hero.genres}</span></div>
          <h1 className="max-w-[850px] text-[clamp(3.5rem,9vw,7.5rem)] font-black leading-[.85] tracking-[-.075em] text-white">{hero.title}</h1>
          <p className="mt-4 text-sm font-medium text-white/75 md:text-base">{hero.subtitle}</p>
          <p className="mt-5 max-w-[470px] text-sm leading-6 text-white/70 md:text-[15px]">{hero.synopsis}</p>
          <div className="mt-7 flex flex-wrap gap-3"><PillButton kind="primary"><Plus size={17}/> Add to library</PillButton><PillButton>Details <ChevronRight size={15}/></PillButton></div>
        </div>
        <div className="absolute bottom-[116px] left-6 z-10 w-[calc(100%-3rem)] md:bottom-10 md:left-[9%] md:w-auto">
          <div className="mb-3 flex items-end gap-2.5">{mock.heroes.map((item, index) => <button key={item.title} onClick={() => changeHero(index)} aria-label={`Show ${item.title}`} aria-current={active === index} className={`relative h-[76px] w-[54px] overflow-hidden rounded-lg border-2 transition-all duration-300 md:h-[90px] md:w-16 ${active === index ? 'scale-105 border-white shadow-[0_0_18px_rgba(255,255,255,.28)]' : 'border-white/15 opacity-60 hover:scale-105 hover:opacity-100'}`}><img src={posterUrl(item.poster)} alt="" className="size-full object-cover"/></button>)}</div>
          <div className="h-[2px] w-[318px] max-w-full overflow-hidden rounded-full bg-white/20"><div key={active} className="h-full origin-left animate-[hero-progress_7s_linear_forwards] bg-white" /></div>
        </div>
        <div className="absolute bottom-10 right-6 z-10 flex gap-2 md:right-10"><IconButton label={favorite ? 'Remove from favorites' : 'Add to favorites'} onClick={() => setFavorite(!favorite)}><Heart size={17} className={favorite ? 'fill-white' : ''}/></IconButton><IconButton label={bookmarked ? 'Remove bookmark' : 'Bookmark'} onClick={() => setBookmarked(!bookmarked)}><Bookmark size={16} className={bookmarked ? 'fill-white' : ''}/></IconButton><IconButton label="Add to library"><Plus size={18}/></IconButton></div>
      </section>
      <div className="relative z-10 -mt-1 space-y-10 overflow-hidden px-6 pb-3 md:space-y-12 md:px-10 lg:px-[4vw]">
        <MediaRow title={query ? 'Matching movies' : 'Trending Movies'} href="#trending-movies" items={query ? filteredMovies : mock.trendingMovies} loading={loading}/>
        <MediaRow title="Popular Series" href="#popular-series" items={mock.popularSeries} loading={loading} mediaType="tv"/>
        <MediaRow title="Top Anime" href="#top-anime" items={mock.topAnime} loading={loading}/>
        <MediaRow title="Trending Manga" href="#trending-manga" items={mock.trendingManga} loading={loading}/>
        <section id="library">
          <SectionHeader title="Continue where you left off" href="#library"/>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {mock.continueWatching.map((item) => <a key={item.title} href={`/title/${item.title.toLowerCase().replaceAll(' ', '-')}`} className="group relative aspect-video w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:w-[340px] lg:w-[calc(25%-12px)]">
              <img src={backdropUrl(item.image)} alt="" loading="lazy" className="size-full object-cover opacity-55 transition duration-500 group-hover:scale-105 group-hover:opacity-70"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[#090911] via-[#090911]/30 to-transparent"/>
              <div className="absolute inset-x-4 bottom-4"><div className="mb-2 flex items-center justify-between gap-2"><h3 className="truncate text-sm font-semibold text-white">{item.title}</h3><StatusBadge status={item.status}/></div><p className="mb-2 text-[11px] text-white/60">{item.subtitle}</p><div className="h-1 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-violet-300" style={{ width: `${item.progress}%` }}/></div></div>
            </a>)}
          </div>
        </section>
        <footer className="flex items-center justify-between border-t border-white/[0.07] py-6 text-[11px] text-white/35"><span className="font-semibold tracking-[-.04em] text-white/70">reel<span className="text-violet-300">.</span></span><span>Keep every story close.</span><span>© 2024 Reel</span></footer>
      </div>
    </main>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-white/10 bg-[#0b0b14]/90 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-2xl md:hidden">{mock.nav.map(({label, icon: Icon}) => <button key={label} onClick={() => setActive(0)} aria-label={label} className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[9px] transition ${label === 'Home' ? 'text-white' : 'text-white/40'}`}><span className={`flex size-8 items-center justify-center rounded-full ${label === 'Home' ? 'bg-white/15' : ''}`}><Icon size={17}/></span>{label}</button>)}</nav>
  </div>
}
