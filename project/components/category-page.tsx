'use client'

import { useEffect, useMemo, useState } from 'react'
import { BookOpen, ChevronDown, Film, Grid2X2, List, SlidersHorizontal, Sparkles, Tv } from 'lucide-react'
import { PosterCard, type MediaItem } from '@/components/reel-demo'

type Category = 'movies' | 'series' | 'anime' | 'manga'
const categoryIcons: Record<Category, typeof Film> = { movies: Film, series: Tv, anime: Sparkles, manga: BookOpen }
type ListingItem = MediaItem & { genres: string[]; format?: string; status?: string; inLibrary?: boolean; libraryStatus?: string }

const catalog: Record<Category, { title: string; description: string; source: string; accent: string; accentText: string; glow: string; items: ListingItem[] }> = {
  movies: {
    title: 'Movies', description: 'Find your next favorite film, from all-time classics to what’s new in theaters.', source: 'TMDb', accent: 'violet', accentText: 'text-violet-200', glow: 'rgba(139,92,246,.20)',
    items: [
      { title: 'Dune: Part Two', year: '2024', source: 'TMDb', image: 'photo-1462331940025-496dfbfc7564', rating: '8.6', slug: 'dune-part-two', genres: ['Sci-fi', 'Adventure'], inLibrary: true, libraryStatus: 'In progress' },
      { title: 'Past Lives', year: '2023', source: 'TMDb', image: 'photo-1485846234645-a62644f84728', rating: '7.9', slug: 'past-lives', genres: ['Drama', 'Romance'] },
      { title: 'The Batman', year: '2022', source: 'TMDb', image: 'photo-1509347528160-9a9e33742cdb', rating: '7.8', slug: 'the-batman', genres: ['Action', 'Crime'], inLibrary: true, libraryStatus: 'Planned' },
      { title: 'Perfect Days', year: '2023', source: 'TMDb', image: 'photo-1478720568477-152d9b164e26', rating: '7.9', slug: 'perfect-days', genres: ['Drama'] },
      { title: 'Interstellar', year: '2014', source: 'TMDb', image: 'photo-1534796636912-3b95b3ab5986', rating: '8.7', slug: 'interstellar', genres: ['Sci-fi', 'Adventure'] },
      { title: 'The Zone of Interest', year: '2023', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '7.4', slug: 'the-zone-of-interest', genres: ['Drama', 'History'] },
      { title: 'The Grand Budapest Hotel', year: '2014', source: 'TMDb', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.1', slug: 'grand-budapest-hotel', genres: ['Comedy', 'Adventure'] },
      { title: 'Everything Everywhere', year: '2022', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '7.8', slug: 'everything-everywhere', genres: ['Sci-fi', 'Comedy'] },
      { title: 'The Northman', year: '2022', source: 'TMDb', image: 'photo-1475274047050-1d0c0975c63e', rating: '7.0', slug: 'the-northman', genres: ['Action', 'Adventure'] },
    ],
  },
  series: {
    title: 'Series', description: 'Long stories, unforgettable characters. Find a new series to settle into.', source: 'TMDb', accent: 'blue', accentText: 'text-blue-200', glow: 'rgba(59,130,246,.18)',
    items: [
      { title: 'The Bear', year: '2022', source: 'TMDb', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.6', slug: 'the-bear', genres: ['Drama', 'Comedy'], status: 'Finished', inLibrary: true, libraryStatus: 'In progress' },
      { title: 'The Last of Us', year: '2023', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '8.7', slug: 'the-last-of-us', genres: ['Drama', 'Action'], status: 'Airing' },
      { title: 'Severance', year: '2022', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '8.7', slug: 'severance', genres: ['Sci-fi', 'Mystery'], status: 'Airing' },
      { title: 'Succession', year: '2018', source: 'TMDb', image: 'photo-1500530855697-b586d89ba3ee', rating: '8.9', slug: 'succession', genres: ['Drama'], status: 'Finished', inLibrary: true, libraryStatus: 'Completed' },
      { title: 'The White Lotus', year: '2021', source: 'TMDb', image: 'photo-1533105079780-92b9be482077', rating: '8.0', slug: 'the-white-lotus', genres: ['Drama', 'Comedy'], status: 'Finished' },
      { title: 'Dark', year: '2017', source: 'TMDb', image: 'photo-1519608487953-e999c86e7455', rating: '8.7', slug: 'dark', genres: ['Sci-fi', 'Mystery'], status: 'Finished' },
      { title: 'Shōgun', year: '2024', source: 'TMDb', image: 'photo-1518709268805-4e9042af9f23', rating: '8.6', slug: 'shogun', genres: ['Drama', 'History'], status: 'Finished' },
      { title: 'The Queen’s Gambit', year: '2020', source: 'TMDb', image: 'photo-1485846234645-a62644f84728', rating: '8.5', slug: 'queens-gambit', genres: ['Drama'], status: 'Finished' },
    ],
  },
  anime: {
    title: 'Anime', description: 'Discover remarkable worlds, from seasonal favorites to timeless stories.', source: 'MAL', accent: 'pink', accentText: 'text-pink-200', glow: 'rgba(236,72,153,.18)',
    items: [
      { title: 'Jujutsu Kaisen', year: '2020', source: 'MAL', image: '/images/jujutsu-cover.png', rating: '8.5', slug: 'jujutsu-kaisen', genres: ['Action', 'Fantasy'], format: 'TV', status: 'Airing', inLibrary: true, libraryStatus: 'In progress' },
      { title: 'Your Name', year: '2016', source: 'MAL', image: 'photo-1534447677768-be436bb09401', rating: '8.8', slug: 'your-name', genres: ['Romance', 'Drama'], format: 'Movie', status: 'Finished' },
      { title: 'Demon Slayer', year: '2019', source: 'MAL', image: 'photo-1518709268805-4e9042af9f23', rating: '8.5', slug: 'demon-slayer', genres: ['Action', 'Fantasy'], format: 'TV', status: 'Finished' },
      { title: 'Vinland Saga', year: '2019', source: 'MAL', image: 'photo-1519608487953-e999c86e7455', rating: '8.8', slug: 'vinland-saga', genres: ['Action', 'Drama'], format: 'TV', status: 'Finished', inLibrary: true, libraryStatus: 'Planned' },
      { title: 'Frieren', year: '2023', source: 'MAL', image: 'photo-1475274047050-1d0c0975c63e', rating: '9.3', slug: 'frieren', genres: ['Fantasy', 'Adventure'], format: 'TV', status: 'Finished' },
      { title: 'Haikyu!!', year: '2014', source: 'MAL', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.4', slug: 'haikyu', genres: ['Comedy', 'Drama'], format: 'TV', status: 'Finished' },
      { title: 'Spy x Family', year: '2022', source: 'MAL', image: 'photo-1485846234645-a62644f84728', rating: '8.3', slug: 'spy-family', genres: ['Comedy', 'Action'], format: 'TV', status: 'Airing' },
      { title: 'Chainsaw Man', year: '2022', source: 'MAL', image: 'photo-1509347528160-9a9e33742cdb', rating: '8.5', slug: 'chainsaw-man', genres: ['Action', 'Fantasy'], format: 'OVA', status: 'Finished' },
    ],
  },
  manga: {
    title: 'Manga', description: 'Turn the page on a new world. Explore manga, manhwa, and more.', source: 'MangaDex', accent: 'amber', accentText: 'text-amber-200', glow: 'rgba(245,158,11,.17)',
    items: [
      { title: 'Berserk', year: '1989', source: 'MangaDex', image: '/images/berserk-cover.png', rating: '9.5', slug: 'berserk', genres: ['Action', 'Fantasy'], format: 'Manga', inLibrary: true, libraryStatus: 'In progress' },
      { title: 'One Piece', year: '1997', source: 'MangaDex', image: 'photo-1518709268805-4e9042af9f23', rating: '9.2', slug: 'one-piece', genres: ['Adventure', 'Comedy'], format: 'Manga' },
      { title: 'Blue Period', year: '2017', source: 'MangaDex', image: 'photo-1534447677768-be436bb09401', rating: '8.2', slug: 'blue-period', genres: ['Drama'], format: 'Manga' },
      { title: 'Vagabond', year: '1998', source: 'MangaDex', image: 'photo-1519608487953-e999c86e7455', rating: '9.3', slug: 'vagabond', genres: ['Action', 'Drama'], format: 'Manga', inLibrary: true, libraryStatus: 'Planned' },
      { title: 'Goodnight Punpun', year: '2007', source: 'MangaDex', image: 'photo-1485846234645-a62644f84728', rating: '9.0', slug: 'goodnight-punpun', genres: ['Drama', 'Romance'], format: 'Manga' },
      { title: 'Sakamoto Days', year: '2020', source: 'MangaDex', image: 'photo-1517604931442-7e0c8ed2963c', rating: '8.4', slug: 'sakamoto-days', genres: ['Action', 'Comedy'], format: 'Manga' },
      { title: 'Dandadan', year: '2021', source: 'MangaDex', image: 'photo-1462331940025-496dfbfc7564', rating: '8.7', slug: 'dandadan', genres: ['Action', 'Fantasy'], format: 'Manga' },
      { title: 'The Apothecary Diaries', year: '2017', source: 'MangaDex', image: 'photo-1478720568477-152d9b164e26', rating: '8.8', slug: 'apothecary-diaries', genres: ['Drama', 'Mystery'], format: 'Novel' },
    ],
  },
}

const allGenres = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Mystery', 'Romance', 'Sci-fi']
const controlClass = 'h-9 rounded-xl border border-white/10 bg-[#15141d]/90 px-3 text-xs text-white/80 outline-none transition focus:border-white/30 focus-visible:ring-2 focus-visible:ring-white/20'

function PosterSkeleton({ compact }: { compact: boolean }) {
  return <div aria-hidden="true" className={compact ? 'flex flex-col gap-3' : 'grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-x-4'}>{Array.from({ length: compact ? 4 : 12 }, (_, index) => <div key={index} className={compact ? 'flex gap-4 rounded-2xl border border-white/[0.06] p-3' : ''}><div className={`${compact ? 'h-24 w-16 shrink-0' : 'aspect-[2/3]'} animate-pulse rounded-2xl bg-white/[0.07]`} /><div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-white/[0.07]" /></div>)}</div>
}

export function CategoryPage({ category }: { category: Category }) {
  const config = catalog[category]
  const [sort, setSort] = useState('Popular')
  const [genres, setGenres] = useState<string[]>([])
  const [year, setYear] = useState('Any year')
  const [format, setFormat] = useState('Any format')
  const [status, setStatus] = useState('Any status')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 420)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredItems = useMemo(() => {
    const results = config.items.filter((item) =>
      (!genres.length || genres.some((genre) => item.genres.includes(genre))) &&
      (year === 'Any year' || (year === '2020s' ? Number(item.year) >= 2020 : year === '2010s' ? Number(item.year) >= 2010 && Number(item.year) < 2020 : Number(item.year) < 2010)) &&
      (format === 'Any format' || item.format === format) &&
      (status === 'Any status' || item.status === status),
    )
    if (sort === 'Top rated') return results.sort((a, b) => Number(b.rating) - Number(a.rating))
    if (sort === 'Newest') return results.sort((a, b) => Number(b.year) - Number(a.year))
    if (sort === 'A to Z') return results.sort((a, b) => a.title.localeCompare(b.title))
    return results
  }, [config.items, format, genres, sort, status, year])

  const visibleItems = filteredItems.slice(0, page * 8)
  const pageCount = Math.max(1, Math.ceil(filteredItems.length / 8))
  const changeFilter = (setter: (value: string) => void) => (event: React.ChangeEvent<HTMLSelectElement>) => {
    setter(event.target.value)
    setPage(1)
  }
  const toggleGenre = (genre: string) => {
    setGenres((selected) => selected.includes(genre) ? selected.filter((item) => item !== genre) : [...selected, genre])
    setPage(1)
  }

  return <div className="min-h-screen bg-[#090911] text-white" style={{ '--category-glow': config.glow } as React.CSSProperties}>
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[76px] flex-col items-center border-r border-white/[0.08] bg-[#0b0b14]/75 py-6 backdrop-blur-2xl md:flex">
      <a href="/" aria-label="Reel home" className="mb-10 grid size-9 grid-cols-2 gap-[3px] rounded-xl bg-white/10 p-2">{[0, 1, 2, 3].map((dot) => <span key={dot} className="rounded-[2px] bg-gradient-to-br from-white to-violet-300" />)}</a>
      <nav aria-label="Browse categories" className="flex flex-col gap-3">{(['movies', 'series', 'anime', 'manga'] as Category[]).map((item) => { const Icon = categoryIcons[item]; return <a key={item} href={`/category/${item}`} aria-current={item === category ? 'page' : undefined} aria-label={catalog[item].title} className={`flex size-11 items-center justify-center rounded-full transition ${item === category ? 'border border-white/20 bg-white/15 text-white' : 'text-white/45 hover:bg-white/10 hover:text-white'}`} title={catalog[item].title}><Icon size={18} strokeWidth={1.7} /></a> })}</nav>
    </aside>
    <header className="fixed left-0 right-0 top-0 z-20 flex h-[76px] items-center justify-between px-5 md:left-[76px] md:px-10"><a href="/" className="text-lg font-bold tracking-[-.07em] md:hidden">reel<span className="text-violet-300">.</span></a><a href="/" className="ml-auto text-xs text-white/50 transition hover:text-white">Back to discovery <span aria-hidden="true">↗</span></a></header>
    <main className="pb-20 md:ml-[76px]">
      <section className="relative isolate flex h-[280px] items-end overflow-hidden px-6 pb-8 pt-24 sm:h-[310px] md:px-10 lg:px-[4vw]">
        <img src={config.items[0].image.startsWith('/') ? config.items[0].image : `https://images.unsplash.com/${config.items[0].image}?auto=format&fit=crop&w=1800&q=90`} alt="" aria-hidden="true" className="absolute inset-0 -z-20 size-full scale-110 object-cover object-center blur-[3px]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,9,17,.88),rgba(18,15,35,.66),rgba(9,9,17,.4)),linear-gradient(0deg,#090911_0%,transparent_70%)]" />
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(ellipse at 25% 50%, var(--category-glow), transparent 55%)' }} />
        <div className="max-w-3xl"><p className={`mb-3 text-[10px] font-semibold uppercase tracking-[.24em] ${config.accentText}`}>Browse collection <span className="ml-2 rounded-full border border-white/15 bg-black/20 px-2 py-1 text-[9px] tracking-wider text-white/65">{config.source}</span></p><h1 className="text-5xl font-semibold tracking-[-.06em] sm:text-6xl">{config.title}</h1><p className="mt-3 max-w-xl text-sm leading-6 text-white/65 sm:text-base">{config.description}</p></div>
      </section>
      <section aria-label="Category filters" className="sticky top-[76px] z-20 border-y border-white/[0.08] bg-[#0c0b13]/80 backdrop-blur-2xl">
        <div className="flex flex-col gap-3 px-4 py-3 md:px-8 lg:px-[4vw]">
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="sr-only" htmlFor="category-sort">Sort titles</label><span className="flex items-center gap-2 text-white/40"><SlidersHorizontal size={14}/><select id="category-sort" value={sort} onChange={changeFilter(setSort)} className={controlClass}>{['Popular', 'Top rated', 'Newest', 'A to Z'].map((option) => <option key={option}>{option}</option>)}</select></span>
            <label className="sr-only" htmlFor="category-year">Year range</label><span className="relative"><select id="category-year" value={year} onChange={changeFilter(setYear)} className={`${controlClass} appearance-none pr-8`}>{['Any year', '2020s', '2010s', 'Before 2010'].map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-3 text-white/45" /></span>
            {(category === 'anime' || category === 'manga') && <><label className="sr-only" htmlFor="category-format">Format</label><select id="category-format" value={format} onChange={changeFilter(setFormat)} className={controlClass}>{['Any format', ...(category === 'anime' ? ['TV', 'Movie', 'OVA'] : ['Manga', 'Manhwa', 'Novel'])].map((option) => <option key={option}>{option}</option>)}</select></>}
            {(category === 'series' || category === 'anime') && <><label className="sr-only" htmlFor="category-status">Status</label><select id="category-status" value={status} onChange={changeFilter(setStatus)} className={controlClass}>{['Any status', 'Airing', 'Finished'].map((option) => <option key={option}>{option}</option>)}</select></>}
            <div className="ml-auto flex items-center gap-1 rounded-xl border border-white/10 bg-white/[.04] p-1" aria-label="View mode">
              <button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')} className={`flex size-8 items-center justify-center rounded-lg transition ${view === 'grid' ? 'bg-white/15 text-white' : 'text-white/40 hover:text-white'}`}><Grid2X2 size={15}/></button>
              <button type="button" aria-label="Compact list view" aria-pressed={view === 'list'} onClick={() => setView('list')} className={`flex size-8 items-center justify-center rounded-lg transition ${view === 'list' ? 'bg-white/15 text-white' : 'text-white/40 hover:text-white'}`}><List size={16}/></button>
            </div>
          </div>
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5" aria-label="Filter by genre">
            {allGenres.map((genre) => <button type="button" key={genre} aria-pressed={genres.includes(genre)} onClick={() => toggleGenre(genre)} className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] transition ${genres.includes(genre) ? 'border-white/30 bg-white/15 text-white' : 'border-white/[0.08] bg-white/[0.025] text-white/50 hover:border-white/20 hover:text-white/80'}`}>{genre}</button>)}
          </div>
        </div>
      </section>
      <section className="px-5 pt-7 md:px-8 lg:px-[4vw]" aria-live="polite">
        <div className="mb-5 flex items-center justify-between"><p className="text-xs text-white/45">{filteredItems.length} {config.title.toLowerCase()} <span className="mx-1 text-white/20">/</span> <span className="text-white/65">{sort}</span></p><p className="hidden text-[10px] uppercase tracking-[.18em] text-white/35 sm:block">Powered by {config.source}</p></div>
        {loading ? <PosterSkeleton compact={view === 'list'} /> : filteredItems.length === 0 ? <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[.02] px-6 text-center"><span className="mb-4 flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[.04] text-white/45"><SlidersHorizontal size={19}/></span><h2 className="text-lg font-medium">No titles found</h2><p className="mt-2 max-w-sm text-sm text-white/45">Try adjusting your filters to find something to watch or read.</p><button type="button" onClick={() => { setGenres([]); setYear('Any year'); setFormat('Any format'); setStatus('Any status'); setPage(1) }} className="mt-5 rounded-xl border border-white/15 px-4 py-2 text-xs text-white/75 transition hover:bg-white/10">Clear filters</button></div> : <>
          <div id="category-results" data-page={page} className={view === 'grid' ? 'grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-x-4' : 'flex flex-col gap-3'}>
            {visibleItems.map((item) => <PosterCard key={item.slug} item={item} mediaType={category === 'series' ? 'tv' : 'movie'} source={category === 'anime' ? 'MAL' : category === 'manga' ? 'MangaDex' : undefined} inLibrary={item.inLibrary} libraryStatus={item.libraryStatus} compact={view === 'list'} />)}
          </div>
          <div className="mt-10 flex flex-col items-center gap-5">
            {visibleItems.length < filteredItems.length && <button type="button" data-hx-target="#category-results" data-hx-swap="beforeend" {...{ 'hx-get': `/category/${category}?page=${page + 1}` }} onClick={() => setPage((current) => current + 1)} className="rounded-xl border border-white/15 bg-white/[.05] px-5 py-3 text-xs font-medium text-white/80 transition hover:border-white/25 hover:bg-white/10">Load more</button>}
            <nav aria-label="Category pages" className="flex items-center gap-1.5">{Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => <button type="button" key={pageNumber} aria-current={pageNumber === page ? 'page' : undefined} onClick={() => { setPage(pageNumber); document.getElementById('category-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} className={`flex size-9 items-center justify-center rounded-xl text-xs transition ${pageNumber === page ? 'bg-white text-[#111018]' : 'border border-white/10 text-white/50 hover:bg-white/10 hover:text-white'}`}>{pageNumber}</button>)}</nav>
          </div>
        </>}
      </section>
    </main>
  </div>
}
