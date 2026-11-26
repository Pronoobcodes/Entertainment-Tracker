'use client'

import { useState } from 'react'
import { ArrowLeft, Check, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Heart, Plus, Share2, Star } from 'lucide-react'
import { PosterCard, type MediaItem } from '@/components/reel-demo'

type Source = 'MAL' | 'MangaDex'
type LibraryStatus = 'Planned' | 'In progress' | 'Completed' | 'Dropped' | 'On hold'
type Entry = {
  slug: string
  title: string
  originalTitle: string
  image: string
  year: string
  score: string
  rank: string
  popularity: string
  genres: string[]
  synopsis: string
  inLibrary?: boolean
  libraryStatus?: LibraryStatus
  progress?: number
  total?: number
  characters: { name: string; role: string; image: string }[]
  related: MediaItem[]
  recommendations: MediaItem[]
  episodes?: { number: number; title: string; date: string }[]
  chapters?: { number: string; title: string; date: string }[]
  anime?: { count: number; status: 'Airing' | 'Finished'; season: string; studio: string; material: string; duration: string }
  manga?: { count: number; volumes: number; status: 'Ongoing' | 'Completed' | 'Hiatus'; author: string; artist: string; serialization: string; demographic: string }
}

const imageUrl = (image: string, width = 900) => image.startsWith('/') ? image : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=88`
const items: Record<Source, Record<string, Entry>> = {
  MAL: {
    'jujutsu-kaisen': {
      slug: 'jujutsu-kaisen', title: 'Jujutsu Kaisen', originalTitle: '呪術廻戦', image: '/images/jujutsu-cover.png', year: '2020', score: '8.5', rank: '#42', popularity: '#18', genres: ['Action', 'Dark Fantasy', 'Supernatural'], synopsis: 'Yuji Itadori is a boy with tremendous physical strength, though he lives a perfectly ordinary high school life. One day, to save a classmate who has been attacked by curses, he eats a cursed object and becomes host to a powerful spirit. With no way back, Yuji enters the dangerous world of jujutsu sorcerers, determined to protect others from the same fate.', inLibrary: true, libraryStatus: 'In progress', progress: 14, total: 24,
      anime: { count: 24, status: 'Airing', season: 'Fall 2020', studio: 'MAPPA', material: 'Manga', duration: '23 min / ep.' },
      episodes: [{ number: 1, title: 'Ryomen Sukuna', date: 'Oct 3, 2020' }, { number: 2, title: 'For Myself', date: 'Oct 10, 2020' }, { number: 3, title: 'Girl of Steel', date: 'Oct 17, 2020' }, { number: 4, title: 'Curse Womb Must Die', date: 'Oct 24, 2020' }, { number: 5, title: 'Curse Womb Must Die —II—', date: 'Oct 31, 2020' }],
      characters: [{ name: 'Yuji Itadori', role: 'Main', image: 'photo-1500648767791-00dcc994a43e' }, { name: 'Megumi Fushiguro', role: 'Main', image: 'photo-1506794778202-cad84cf45f1d' }, { name: 'Nobara Kugisaki', role: 'Main', image: 'photo-1534528741775-53994a69daeb' }, { name: 'Satoru Gojo', role: 'Supporting', image: 'photo-1507003211169-0a1dd7228f2d' }, { name: 'Ryomen Sukuna', role: 'Supporting', image: 'photo-1531123897727-8f129e1688ce' }],
      related: [{ title: 'Jujutsu Kaisen', year: '2018', source: 'MangaDex', image: 'photo-1509347528160-9a9e33742cdb', rating: '8.7', slug: 'jujutsu-kaisen' }],
      recommendations: [{ title: 'Chainsaw Man', year: '2022', source: 'MAL', image: 'photo-1509347528160-9a9e33742cdb', rating: '8.5', slug: 'chainsaw-man' }, { title: 'Demon Slayer', year: '2019', source: 'MAL', image: 'photo-1518709268805-4e9042af9f23', rating: '8.5', slug: 'demon-slayer' }, { title: 'Vinland Saga', year: '2019', source: 'MAL', image: 'photo-1519608487953-e999c86e7455', rating: '8.8', slug: 'vinland-saga' }, { title: 'Frieren', year: '2023', source: 'MAL', image: 'photo-1475274047050-1d0c0975c63e', rating: '9.3', slug: 'frieren' }],
    },
    'your-name': { slug: 'your-name', title: 'Your Name.', originalTitle: '君の名は。', image: 'photo-1534447677768-be436bb09401', year: '2016', score: '8.8', rank: '#26', popularity: '#2', genres: ['Romance', 'Drama', 'Supernatural'], synopsis: 'Mitsuha and Taki are strangers living completely different lives. One night, they suddenly switch places, and a remarkable connection begins to form across distance and time.', anime: { count: 1, status: 'Finished', season: 'Summer 2016', studio: 'CoMix Wave Films', material: 'Original', duration: '1 hr. 46 min.' }, episodes: [{ number: 1, title: 'Your Name.', date: 'Aug 26, 2016' }], characters: [{ name: 'Mitsuha Miyamizu', role: 'Main', image: 'photo-1534528741775-53994a69daeb' }, { name: 'Taki Tachibana', role: 'Main', image: 'photo-1500648767791-00dcc994a43e' }, { name: 'Miki Okudera', role: 'Supporting', image: 'photo-1544005313-94ddf0286df2' }], related: [], recommendations: [] },
    'demon-slayer': { slug: 'demon-slayer', title: 'Demon Slayer: Kimetsu no Yaiba', originalTitle: '鬼滅の刃', image: 'photo-1518709268805-4e9042af9f23', year: '2019', score: '8.5', rank: '#38', popularity: '#4', genres: ['Action', 'Fantasy'], synopsis: 'After a demon attack leaves his family slaughtered and his sister transformed, Tanjiro begins a long journey to find a cure and bring justice to those he has lost.', anime: { count: 26, status: 'Finished', season: 'Spring 2019', studio: 'ufotable', material: 'Manga', duration: '23 min / ep.' }, episodes: [{ number: 1, title: 'Cruelty', date: 'Apr 6, 2019' }, { number: 2, title: 'Trainer Sakonji Urokodaki', date: 'Apr 13, 2019' }, { number: 3, title: 'Sabito and Makomo', date: 'Apr 20, 2019' }], characters: [], related: [], recommendations: [] },
    'vinland-saga': { slug: 'vinland-saga', title: 'Vinland Saga', originalTitle: 'ヴィンランド・サガ', image: 'photo-1519608487953-e999c86e7455', year: '2019', score: '8.8', rank: '#24', popularity: '#45', genres: ['Action', 'Adventure', 'Drama'], synopsis: 'Thorfinn grows up in the shadow of war, driven by revenge and the promise of a land beyond the horizon. His journey asks what it truly means to be a warrior.', anime: { count: 24, status: 'Finished', season: 'Summer 2019', studio: 'Wit Studio', material: 'Manga', duration: '24 min / ep.' }, episodes: [{ number: 1, title: 'Somewhere Not Here', date: 'Jul 8, 2019' }], characters: [], related: [], recommendations: [] },
    frieren: { slug: 'frieren', title: 'Frieren: Beyond Journey’s End', originalTitle: '葬送のフリーレン', image: 'photo-1475274047050-1d0c0975c63e', year: '2023', score: '9.3', rank: '#1', popularity: '#57', genres: ['Adventure', 'Drama', 'Fantasy'], synopsis: 'After the hero’s party defeats the Demon King, the elven mage Frieren begins a quiet journey to understand the lives and memories of the people she once traveled with.', anime: { count: 28, status: 'Finished', season: 'Fall 2023', studio: 'Madhouse', material: 'Manga', duration: '24 min / ep.' }, episodes: [{ number: 1, title: 'The End of the Journey', date: 'Sep 29, 2023' }], characters: [], related: [], recommendations: [] },
    haikyu: { slug: 'haikyu', title: 'Haikyu!!', originalTitle: 'ハイキュー!!', image: 'photo-1517604931442-7e0c8ed2963c', year: '2014', score: '8.4', rank: '#58', popularity: '#11', genres: ['Sports', 'Comedy', 'Drama'], synopsis: 'Inspired by a legendary player known as the Little Giant, Shoyo Hinata joins his high school volleyball team and discovers the power of playing together.', anime: { count: 25, status: 'Finished', season: 'Spring 2014', studio: 'Production I.G', material: 'Manga', duration: '24 min / ep.' }, episodes: [{ number: 1, title: 'The End and the Beginning', date: 'Apr 6, 2014' }], characters: [], related: [], recommendations: [] },
    'spy-family': { slug: 'spy-family', title: 'SPY x FAMILY', originalTitle: 'SPY×FAMILY', image: 'photo-1485846234645-a62644f84728', year: '2022', score: '8.3', rank: '#75', popularity: '#3', genres: ['Action', 'Comedy'], synopsis: 'A spy, an assassin, and a telepath each hide their true identity as they form an unlikely family. Their everyday life becomes an adventure no one planned for.', anime: { count: 12, status: 'Finished', season: 'Spring 2022', studio: 'Wit Studio, CloverWorks', material: 'Manga', duration: '24 min / ep.' }, episodes: [{ number: 1, title: 'Operation Strix', date: 'Apr 9, 2022' }], characters: [], related: [], recommendations: [] },
    'chainsaw-man': { slug: 'chainsaw-man', title: 'Chainsaw Man', originalTitle: 'チェンソーマン', image: 'photo-1509347528160-9a9e33742cdb', year: '2022', score: '8.5', rank: '#36', popularity: '#5', genres: ['Action', 'Dark Fantasy'], synopsis: 'In a world where devils embody human fears, Denji’s difficult life changes when he becomes one with his devil companion, Pochita.', anime: { count: 12, status: 'Finished', season: 'Fall 2022', studio: 'MAPPA', material: 'Manga', duration: '24 min / ep.' }, episodes: [{ number: 1, title: 'Dog & Chainsaw', date: 'Oct 12, 2022' }], characters: [], related: [], recommendations: [] },
    berserk: { slug: 'berserk', title: 'Berserk', originalTitle: 'ベルセルク', image: 'photo-1519608487953-e999c86e7455', year: '1997', score: '8.6', rank: '#115', popularity: '#90', genres: ['Action', 'Dark Fantasy'], synopsis: 'Guts, a lone swordsman with a tragic past, joins the Band of the Hawk and becomes part of a struggle that will shape the fate of a kingdom.', anime: { count: 25, status: 'Finished', season: 'Fall 1997', studio: 'OLM', material: 'Manga', duration: '23 min / ep.' }, episodes: [{ number: 1, title: 'The Black Swordsman', date: 'Oct 8, 1997' }], characters: [], related: [], recommendations: [] },
  },
  MangaDex: {
    'jujutsu-kaisen': { slug: 'jujutsu-kaisen', title: 'Jujutsu Kaisen', originalTitle: '呪術廻戦', image: 'photo-1509347528160-9a9e33742cdb', year: '2018', score: '8.7', rank: '#25', popularity: '#7', genres: ['Action', 'Dark Fantasy'], synopsis: 'Yuji Itadori joins a secret organization of jujutsu sorcerers to fight curses and protect people from supernatural threats.', manga: { count: 271, volumes: 30, status: 'Completed', author: 'Akutami, Gege', artist: 'Akutami, Gege', serialization: 'Weekly Shounen Jump', demographic: 'Shounen' }, chapters: [{ number: '271', title: 'The End of the Dream', date: 'Sep 30, 2024' }], characters: [], related: [], recommendations: [] },
    berserk: { slug: 'berserk', title: 'Berserk', originalTitle: 'ベルセルク', image: '/images/berserk-cover.png', year: '1989', score: '9.5', rank: '#1', popularity: '#2', genres: ['Action', 'Dark Fantasy', 'Drama'], synopsis: 'Marked for death and pursued by demons, Guts takes up the massive Dragonslayer sword and walks a brutal path through a world shaped by ambition, betrayal, and fate.', inLibrary: true, libraryStatus: 'In progress', progress: 198, total: 374,
      manga: { count: 374, volumes: 42, status: 'Hiatus', author: 'Miura, Kentarou', artist: 'Miura, Kentarou', serialization: 'Young Animal', demographic: 'Seinen' }, chapters: [{ number: '374', title: 'The Astral World', date: 'Apr 28, 2023' }, { number: '373', title: 'A Tear Like Morning Dew', date: 'Apr 14, 2023' }, { number: '372', title: 'The Forest of Spirit Trees', date: 'Dec 9, 2022' }, { number: '371', title: 'The Falling Star', date: 'Nov 11, 2022' }, { number: '370', title: 'A Journey Begins in Flames', date: 'Oct 28, 2022' }],
      characters: [{ name: 'Guts', role: 'Main', image: 'photo-1500648767791-00dcc994a43e' }, { name: 'Griffith', role: 'Main', image: 'photo-1506794778202-cad84cf45f1d' }, { name: 'Casca', role: 'Main', image: 'photo-1534528741775-53994a69daeb' }, { name: 'Puck', role: 'Supporting', image: 'photo-1531123897727-8f129e1688ce' }, { name: 'Skull Knight', role: 'Supporting', image: 'photo-1507003211169-0a1dd7228f2d' }],
      related: [{ title: 'Berserk', year: '1997', source: 'MAL', image: 'photo-1519608487953-e999c86e7455', rating: '8.6', slug: 'berserk' }],
      recommendations: [{ title: 'Vagabond', year: '1998', source: 'MangaDex', image: 'photo-1519608487953-e999c86e7455', rating: '9.3', slug: 'vagabond' }, { title: 'One Piece', year: '1997', source: 'MangaDex', image: 'photo-1518709268805-4e9042af9f23', rating: '9.2', slug: 'one-piece' }, { title: 'Blue Period', year: '2017', source: 'MangaDex', image: 'photo-1534447677768-be436bb09401', rating: '8.2', slug: 'blue-period' }, { title: 'Dandadan', year: '2021', source: 'MangaDex', image: 'photo-1462331940025-496dfbfc7564', rating: '8.7', slug: 'dandadan' }],
    },
    'one-piece': { slug: 'one-piece', title: 'One Piece', originalTitle: 'ワンピース', image: 'photo-1518709268805-4e9042af9f23', year: '1997', score: '9.2', rank: '#3', popularity: '#1', genres: ['Action', 'Adventure', 'Fantasy'], synopsis: 'Monkey D. Luffy sets sail with his crew in search of the legendary One Piece, chasing a dream that could make him King of the Pirates.', manga: { count: 1170, volumes: 111, status: 'Ongoing', author: 'Oda, Eiichiro', artist: 'Oda, Eiichiro', serialization: 'Weekly Shounen Jump', demographic: 'Shounen' }, chapters: [{ number: '1170', title: 'The New Generation', date: 'Nov 17, 2026' }, { number: '1169', title: 'The Promise', date: 'Nov 10, 2026' }, { number: '1168', title: 'The Island of Dawn', date: 'Nov 3, 2026' }], characters: [], related: [], recommendations: [] },
    'blue-period': { slug: 'blue-period', title: 'Blue Period', originalTitle: 'ブルーピリオド', image: 'photo-1534447677768-be436bb09401', year: '2017', score: '8.2', rank: '#420', popularity: '#318', genres: ['Drama', 'Coming of Age'], synopsis: 'Yatora Yaguchi is a popular student who feels little passion for his polished life. A single painting opens a door to a world of art and gives him a new ambition.', manga: { count: 75, volumes: 17, status: 'Ongoing', author: 'Yamaguchi, Tsubasa', artist: 'Yamaguchi, Tsubasa', serialization: '月刊アフタヌーン', demographic: 'Seinen' }, chapters: [{ number: '75', title: 'Blue Period', date: 'Oct 25, 2026' }], characters: [], related: [], recommendations: [] },
    vagabond: { slug: 'vagabond', title: 'Vagabond', originalTitle: 'バガボンド', image: 'photo-1519608487953-e999c86e7455', year: '1998', score: '9.3', rank: '#5', popularity: '#14', genres: ['Action', 'Adventure', 'Historical'], synopsis: 'A fierce young warrior begins a quest for strength and recognition, only to discover that the greatest battles may be the ones fought within.', manga: { count: 327, volumes: 37, status: 'Hiatus', author: 'Yoshikawa, Eiji', artist: 'Inoue, Takehiko', serialization: 'Morning', demographic: 'Seinen' }, chapters: [{ number: '327', title: 'The Perfect Light', date: 'May 21, 2015' }], characters: [], related: [], recommendations: [] },
    'goodnight-punpun': { slug: 'goodnight-punpun', title: 'Goodnight Punpun', originalTitle: 'おやすみプンプン', image: 'photo-1485846234645-a62644f84728', year: '2007', score: '9.0', rank: '#14', popularity: '#32', genres: ['Drama', 'Psychological'], synopsis: 'Punpun’s coming-of-age story follows the ordinary, painful, and sometimes surreal moments that shape his relationships and his understanding of the world.', manga: { count: 147, volumes: 13, status: 'Completed', author: 'Asano, Inio', artist: 'Asano, Inio', serialization: 'Weekly Young Sunday', demographic: 'Seinen' }, chapters: [{ number: '147', title: 'Goodnight Punpun', date: 'Nov 2, 2013' }], characters: [], related: [], recommendations: [] },
    'sakamoto-days': { slug: 'sakamoto-days', title: 'Sakamoto Days', originalTitle: 'SAKAMOTO DAYS', image: 'photo-1517604931442-7e0c8ed2963c', year: '2020', score: '8.4', rank: '#170', popularity: '#48', genres: ['Action', 'Comedy'], synopsis: 'Taro Sakamoto was once the ultimate hitman. Now retired and devoted to family life, he finds that the past has a way of catching up.', manga: { count: 244, volumes: 24, status: 'Ongoing', author: 'Suzuki, Yuuto', artist: 'Suzuki, Yuuto', serialization: 'Weekly Shounen Jump', demographic: 'Shounen' }, chapters: [{ number: '244', title: 'The Old Days', date: 'Nov 16, 2026' }], characters: [], related: [], recommendations: [] },
    dandadan: { slug: 'dandadan', title: 'Dandadan', originalTitle: 'ダンダダン', image: 'photo-1462331940025-496dfbfc7564', year: '2021', score: '8.7', rank: '#66', popularity: '#25', genres: ['Action', 'Comedy', 'Supernatural'], synopsis: 'A believer in ghosts and a skeptic of the paranormal set out to prove each other wrong, then stumble into a world where both are real.', manga: { count: 220, volumes: 21, status: 'Ongoing', author: 'Tatsu, Yukinobu', artist: 'Tatsu, Yukinobu', serialization: 'Shounen Jump+', demographic: 'Shounen' }, chapters: [{ number: '220', title: 'The New Mystery', date: 'Nov 18, 2026' }], characters: [], related: [], recommendations: [] },
    'apothecary-diaries': { slug: 'apothecary-diaries', title: 'The Apothecary Diaries', originalTitle: '薬屋のひとりごと', image: 'photo-1478720568477-152d9b164e26', year: '2017', score: '8.8', rank: '#44', popularity: '#19', genres: ['Drama', 'Mystery', 'Historical'], synopsis: 'Maomao, a clever apothecary, is drawn into the mysteries of the imperial court, where her knowledge of medicine reveals much more than anyone expects.', manga: { count: 82, volumes: 16, status: 'Ongoing', author: 'Hyūga, Natsu', artist: 'Nekokurage', serialization: 'Monthly Big Gangan', demographic: 'Seinen' }, chapters: [{ number: '82', title: 'A Quiet Request', date: 'Oct 25, 2026' }], characters: [], related: [], recommendations: [] },
  },
}

const fallbackRecommendations: Record<Source, MediaItem[]> = {
  MAL: [
    { title: 'Chainsaw Man', year: '2022', source: 'MAL', image: 'photo-1509347528160-9a9e33742cdb', rating: '8.5', slug: 'chainsaw-man' },
    { title: 'Demon Slayer', year: '2019', source: 'MAL', image: 'photo-1518709268805-4e9042af9f23', rating: '8.5', slug: 'demon-slayer' },
    { title: 'Vinland Saga', year: '2019', source: 'MAL', image: 'photo-1519608487953-e999c86e7455', rating: '8.8', slug: 'vinland-saga' },
    { title: 'Frieren', year: '2023', source: 'MAL', image: 'photo-1475274047050-1d0c0975c63e', rating: '9.3', slug: 'frieren' },
  ],
  MangaDex: [
    { title: 'Vagabond', year: '1998', source: 'MangaDex', image: 'photo-1519608487953-e999c86e7455', rating: '9.3', slug: 'vagabond' },
    { title: 'One Piece', year: '1997', source: 'MangaDex', image: 'photo-1518709268805-4e9042af9f23', rating: '9.2', slug: 'one-piece' },
    { title: 'Blue Period', year: '2017', source: 'MangaDex', image: 'photo-1534447677768-be436bb09401', rating: '8.2', slug: 'blue-period' },
    { title: 'Dandadan', year: '2021', source: 'MangaDex', image: 'photo-1462331940025-496dfbfc7564', rating: '8.7', slug: 'dandadan' },
  ],
}

const statuses: LibraryStatus[] = ['Planned', 'In progress', 'Completed', 'Dropped', 'On hold']
const statusStyles: Record<LibraryStatus, string> = {
  Planned: 'border-slate-200/10 bg-slate-400/15 text-slate-200',
  'In progress': 'border-sky-200/10 bg-sky-400/15 text-sky-200',
  Completed: 'border-emerald-200/10 bg-emerald-400/15 text-emerald-200',
  Dropped: 'border-rose-200/10 bg-rose-400/15 text-rose-200',
  'On hold': 'border-amber-200/10 bg-amber-400/15 text-amber-200',
}

function PosterImage({ image, title, className = '' }: { image: string; title: string; className?: string }) {
  return <img src={imageUrl(image)} alt={title} className={className} />
}

function SectionHeading({ eyebrow, children, action }: { eyebrow?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return <div className="mb-5 flex items-end justify-between gap-4"><div>{eyebrow && <p className="mb-1 text-[10px] font-semibold uppercase tracking-[.2em] text-violet-200/60">{eyebrow}</p>}<h2 className="text-xl font-semibold tracking-tight text-white">{children}</h2></div>{action}</div>
}

function LibraryStatusControl({ value, onChange }: { value: LibraryStatus; onChange: (status: LibraryStatus) => void }) {
  const [open, setOpen] = useState(false)
  return <div className="relative"><button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((current) => !current)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition hover:brightness-125 ${statusStyles[value]}`}><span className="size-1.5 rounded-full bg-current" />{value}<ChevronDown size={14} /></button>{open && <div role="menu" aria-label="Choose library status" className="absolute left-0 top-[calc(100%+8px)] z-30 min-w-44 rounded-2xl border border-white/10 bg-[#171621] p-1.5 shadow-2xl shadow-black/40">{statuses.map((status) => <button type="button" role="menuitem" key={status} onClick={() => { onChange(status); setOpen(false) }} className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs text-white/75 transition hover:bg-white/10 hover:text-white">{status}{status === value && <Check size={14} className="text-emerald-300" />}</button>)}</div>}</div>
}

function ProgressControl({ value, total, label, onChange }: { value: number; total: number; label: string; onChange: (value: number) => void }) {
  const percent = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0
  return <section aria-label={`${label} progress`} className="mt-5 max-w-xl rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur-xl"><div className="mb-3 flex items-center justify-between"><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/45">Your progress</p><p className="text-[10px] text-white/45">{percent}%</p></div><div className="mb-4 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-violet-300 transition-all" style={{ width: `${percent}%` }} /></div><div className="flex flex-wrap items-center gap-3"><button type="button" aria-label={`Decrease ${label.toLowerCase()} progress`} onClick={() => onChange(Math.max(0, value - 1))} className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/75 transition hover:bg-white/10"><ChevronLeft size={15} /></button><label className="flex items-center gap-2 text-xs text-white/60"><span className="sr-only">Current {label.toLowerCase()} count</span><input aria-label={`Current ${label.toLowerCase()} count`} type="number" min={0} max={total} value={value} onChange={(event) => onChange(Math.max(0, Math.min(total, Number(event.target.value) || 0)))} className="w-[4.5rem] rounded-lg border border-white/10 bg-white/[.06] px-2 py-2 text-center text-white outline-none focus:border-violet-200/50" /><span>/ {total} {label.toLowerCase()}</span></label><button type="button" aria-label={`Increase ${label.toLowerCase()} progress`} onClick={() => onChange(Math.min(total, value + 1))} className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/75 transition hover:bg-white/10"><ChevronRight size={15} /></button><div className="ml-auto flex gap-2"><button type="button" onClick={() => onChange(Math.max(0, value - 1))} className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-white/55 transition hover:bg-white/10">−1</button><button type="button" onClick={() => onChange(Math.min(total, value + 1))} className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-white/75 transition hover:bg-white/10">+1</button></div></div></section>
}

function PeopleRow({ people }: { people: Entry['characters'] }) {
  if (!people.length) return null
  return <div className="no-scrollbar flex gap-5 overflow-x-auto pb-3">{people.map((person) => <article key={person.name} className="w-[104px] shrink-0 text-center"><div className="mx-auto size-[76px] overflow-hidden rounded-full border border-white/10 bg-white/5"><PosterImage image={person.image} title={person.name} className="size-full object-cover" /></div><h3 className="mt-3 truncate text-xs font-medium text-white/85">{person.name}</h3><p className="mt-1 truncate text-[10px] text-white/40">{person.role}</p></article>)}</div>
}

function EntryRows({ source, item }: { source: Source; item: Entry }) {
  const chapters = item.chapters ?? []
  const episodes = item.episodes ?? []
  if (source === 'MAL') return <section className="mt-10"><SectionHeading eyebrow="Watch list">Episodes</SectionHeading><div className="overflow-hidden rounded-2xl border border-white/[.08] bg-white/[.025]">{episodes.map((episode) => <article key={episode.number} className="flex items-center gap-4 border-b border-white/[.06] px-4 py-4 last:border-0 sm:px-5"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[.06] text-xs font-semibold text-violet-200">{String(episode.number).padStart(2, '0')}</span><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-medium text-white/85">{episode.title}</h3><p className="mt-1 text-[10px] text-white/40">Episode {episode.number}</p></div><time className="shrink-0 text-[10px] text-white/40">{episode.date}</time></article>)}</div></section>
  return <section className="mt-10"><SectionHeading eyebrow="Read list" action={<a href={`https://mangadex.org/titles?q=${encodeURIComponent(item.title)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-white/55 transition hover:text-white">Read on MangaDex <ExternalLink size={13} /></a>}>Chapters</SectionHeading><div className="overflow-hidden rounded-2xl border border-white/[.08] bg-white/[.025]">{chapters.map((chapter) => <article key={chapter.number} className="flex items-center gap-4 border-b border-white/[.06] px-4 py-4 last:border-0 sm:px-5"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[.06] text-[10px] font-semibold text-amber-200">{chapter.number}</span><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-medium text-white/85">{chapter.title}</h3><p className="mt-1 text-[10px] text-white/40">Chapter {chapter.number}</p></div><time className="shrink-0 text-[10px] text-white/40">{chapter.date}</time><a href={`https://mangadex.org/titles?q=${encodeURIComponent(item.title)}`} target="_blank" rel="noreferrer" aria-label={`Read chapter ${chapter.number} of ${item.title} on MangaDex`} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:bg-white/10 hover:text-white"><ExternalLink size={14} /></a></article>)}</div></section>
}

function MetadataGrid({ source, item }: { source: Source; item: Entry }) {
  const detailRows = source === 'MAL' && item.anime ? [
    ['Episodes', String(item.anime.count)], ['Status', item.anime.status], ['Season', item.anime.season], ['Studio', item.anime.studio], ['Source material', item.anime.material], ['Duration', item.anime.duration],
  ] : item.manga ? [
    ['Chapters', item.manga.count.toLocaleString()], ['Volumes', String(item.manga.volumes)], ['Status', item.manga.status], ['Author', item.manga.author], ['Artist', item.manga.artist], ['Serialization', item.manga.serialization], ['Demographic', item.manga.demographic],
  ] : []
  return <dl className="grid grid-cols-2 gap-x-5 gap-y-5 rounded-2xl border border-white/[.08] bg-white/[.025] p-5">{detailRows.map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-[9px] font-semibold uppercase tracking-[.16em] text-white/35">{label}</dt><dd className="mt-1.5 break-words text-xs leading-5 text-white/80">{value}</dd></div>)}</dl>
}

export function AnimeMangaDetailPage({ source, slug }: { source: Source; slug: string }) {
  const item = items[source][slug]
  const [libraryStatus, setLibraryStatus] = useState<LibraryStatus | null>(item?.inLibrary ? item.libraryStatus ?? 'Planned' : null)
  const [addMenuOpen, setAddMenuOpen] = useState(false)
  const [favorite, setFavorite] = useState(false)
  const [shareNotice, setShareNotice] = useState('')
  const [progress, setProgress] = useState(item?.progress ?? 0)
  const [expanded, setExpanded] = useState(false)
  const baseHref = source === 'MAL' ? '/category/anime' : '/category/manga'
  const total = item ? (source === 'MAL' ? item.anime?.count ?? 1 : item.manga?.count ?? 1) : 1
  if (!item) return <main className="flex min-h-screen flex-col items-center justify-center bg-[#090911] px-6 text-center text-white"><span className="mb-4 text-xs uppercase tracking-[.24em] text-white/40">{source}</span><h1 className="text-3xl font-semibold tracking-tight">We couldn&apos;t find that title</h1><a href={baseHref} className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/80 transition hover:bg-white/10"><ArrowLeft size={15} /> Back to {source === 'MAL' ? 'Anime' : 'Manga'}</a></main>

  const shareTitle = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setShareNotice('Link copied')
    } catch {
      setShareNotice('Copy this page link to share')
    }
    window.setTimeout(() => setShareNotice(''), 2000)
  }
  const related = item.related
  const recommendations = item.recommendations.length ? item.recommendations : fallbackRecommendations[source]

  return <div className="min-h-screen bg-[#090911] text-white selection:bg-violet-300/30">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[76px] flex-col items-center border-r border-white/[0.08] bg-[#0b0b14]/75 py-6 backdrop-blur-2xl md:flex"><a href="/" aria-label="Reel home" className="mb-10 grid size-9 grid-cols-2 gap-[3px] rounded-xl bg-white/10 p-2">{[0, 1, 2, 3].map((dot) => <span key={dot} className="rounded-[2px] bg-gradient-to-br from-white to-violet-300" />)}</a><a href={baseHref} aria-label={`Browse ${source === 'MAL' ? 'anime' : 'manga'}`} className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[.12] text-white/80" title={source === 'MAL' ? 'Anime' : 'Manga'}>{source === 'MAL' ? <span className="text-[10px] font-bold">MAL</span> : <span className="text-[10px] font-bold">MD</span>}</a></aside>
    <header className="fixed left-0 right-0 top-0 z-20 flex h-[76px] items-center justify-between px-5 md:left-[76px] md:px-10"><a href="/" className="text-lg font-bold tracking-[-.07em] md:hidden">reel<span className="text-violet-300">.</span></a><a href={baseHref} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3.5 py-2 text-xs text-white/65 backdrop-blur-lg transition hover:bg-white/10 hover:text-white"><ArrowLeft size={14} /><span>{source === 'MAL' ? 'Anime' : 'Manga'}</span></a></header>
    <main className="md:ml-[76px]">
      <section className="relative isolate overflow-hidden px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:px-[5vw]">
        <PosterImage image={item.image} title="" className="absolute inset-0 -z-30 size-full scale-110 object-cover object-center blur-[10px]" />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(9,9,17,.97)_0%,rgba(9,9,17,.84)_48%,rgba(9,9,17,.65)_100%),linear-gradient(0deg,#090911_0%,rgba(9,9,17,.25)_70%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_40%,rgba(147,93,255,.24),transparent_44%)]" />
        <div className="mx-auto grid max-w-[1380px] items-center gap-8 md:grid-cols-[minmax(190px,260px)_minmax(0,1fr)] lg:gap-12">
          <div className="relative mx-auto w-[min(58vw,220px)] shrink-0 md:mx-0 md:w-full"><div className="absolute -inset-3 rounded-[1.7rem] bg-violet-400/25 blur-2xl" /><div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl shadow-black/45"><PosterImage image={item.image} title={`${item.title} cover`} className="size-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/[.03]" /></div></div>
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-2"><span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white/75 backdrop-blur-md">{source}</span><span className="text-xs text-white/40">{source === 'MAL' ? 'Anime' : 'Manga'} <span className="mx-1.5 text-white/20">·</span>{item.year}</span></div>
            <h1 className="max-w-4xl text-[clamp(2.7rem,6vw,5.8rem)] font-black leading-[.94] tracking-[-.075em] text-white">{item.title}</h1><p className="mt-3 text-base text-white/50 sm:text-lg">{item.originalTitle}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs"><span className="inline-flex items-center gap-1.5 text-amber-200"><Star size={15} fill="currentColor" /> <strong className="text-sm">{item.score}</strong><span className="text-white/35">score</span></span><span className="text-white/55"><span className="text-white/30">Rank</span> <strong className="ml-1 font-semibold text-white/80">{item.rank}</strong></span><span className="text-white/55"><span className="text-white/30">Popularity</span> <strong className="ml-1 font-semibold text-white/80">{item.popularity}</strong></span></div>
            <div className="mt-5 flex flex-wrap gap-2">{item.genres.map((genre) => <span key={genre} className="rounded-full border border-white/15 bg-white/[.06] px-3 py-1.5 text-[10px] font-medium text-white/75 backdrop-blur-md">{genre}</span>)}</div>
            <div className="mt-5 max-w-3xl"><p className={`text-sm leading-6 text-white/65 ${expanded ? '' : 'line-clamp-3'}`}>{item.synopsis}</p><button type="button" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)} className="mt-1 text-xs font-medium text-violet-200/80 transition hover:text-violet-100">{expanded ? 'Read less' : 'Read more'}</button></div>
            <div className="relative mt-6 flex flex-wrap items-center gap-3">
              {libraryStatus ? <LibraryStatusControl value={libraryStatus} onChange={setLibraryStatus} /> : <div className="relative"><button type="button" aria-haspopup="menu" aria-expanded={addMenuOpen} onClick={() => setAddMenuOpen((current) => !current)} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111018] transition hover:bg-white/85"><Plus size={16} /> Add to library <ChevronDown size={14} /></button>{addMenuOpen && <div role="menu" aria-label="Choose library status" className="absolute left-0 top-[calc(100%+8px)] z-30 min-w-44 rounded-2xl border border-white/10 bg-[#171621] p-1.5 shadow-2xl shadow-black/40">{statuses.map((status) => <button type="button" role="menuitem" key={status} onClick={() => { setLibraryStatus(status); setAddMenuOpen(false) }} className="flex w-full items-center rounded-xl px-3 py-2.5 text-left text-xs text-white/75 transition hover:bg-white/10 hover:text-white">{status}</button>)}</div>}</div>}
              {source === 'MAL' && <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${item.title} official trailer`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[.04] px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/10"><span className="text-[11px]" aria-hidden="true">▶</span> Trailer</a>}
              <button type="button" aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'} aria-pressed={favorite} onClick={() => setFavorite((current) => !current)} className={`flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[.07] text-white/80 shadow-lg backdrop-blur-xl transition hover:bg-white/15 ${favorite ? 'text-rose-300' : ''}`}><Heart size={17} fill={favorite ? 'currentColor' : 'none'} /></button>
              <button type="button" aria-label="Share title" onClick={shareTitle} className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[.07] text-white/80 shadow-lg backdrop-blur-xl transition hover:bg-white/15"><Share2 size={16} /></button>
              {shareNotice && <span role="status" className="absolute right-0 top-full mt-2 rounded-lg border border-white/10 bg-[#171621] px-3 py-2 text-[11px] text-white/75">{shareNotice}</span>}
            </div>
            {libraryStatus && <ProgressControl value={progress} total={total} label={source === 'MAL' ? 'Episodes' : 'Chapters'} onChange={setProgress} />}
          </div>
        </div>
      </section>
      <div className="mx-auto grid max-w-[1380px] gap-10 px-5 pb-14 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 lg:px-[5vw]">
        <div className="min-w-0"><EntryRows source={source} item={item} />{item.characters.length > 0 && <section className="mt-10"><SectionHeading eyebrow="Meet the cast">Characters</SectionHeading><PeopleRow people={item.characters} /></section>}</div>
        <aside className="flex flex-col gap-5"><MetadataGrid source={source} item={item} /><div className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5"><p className="text-[9px] font-semibold uppercase tracking-[.16em] text-white/35">Catalog source</p><p className="mt-2 text-sm font-medium text-white/85">{source}</p><p className="mt-1 text-[11px] leading-5 text-white/40">{source === 'MAL' ? 'MyAnimeList catalog details' : 'MangaDex catalog details'}</p></div></aside>
      </div>
      {related.length > 0 && <section className="mx-auto max-w-[1380px] overflow-hidden px-5 pb-12 sm:px-8 lg:px-[5vw]"><SectionHeading eyebrow="In the same universe" action={<a href={baseHref} className="text-xs text-white/45 transition hover:text-white">Browse all <span aria-hidden="true">→</span></a>}>Related entries</SectionHeading><div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">{related.map((entry) => <PosterCard key={`${entry.source}-${entry.slug}`} item={entry} source={entry.source === 'MAL' || entry.source === 'MangaDex' ? entry.source : undefined} />)}</div></section>}
      <section className="mx-auto max-w-[1380px] overflow-hidden px-5 pb-16 sm:px-8 lg:px-[5vw]"><SectionHeading eyebrow="More to discover">Recommendations</SectionHeading><div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">{recommendations.map((entry) => <PosterCard key={`${entry.source}-${entry.slug}`} item={entry} source={entry.source === 'MAL' || entry.source === 'MangaDex' ? entry.source : undefined} />)}</div></section>
    </main>
  </div>
}
