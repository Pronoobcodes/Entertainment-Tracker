import type { Metadata } from 'next'
import { AnimeMangaDetailPage } from '@/components/anime-manga-detail-page'

type RouteSource = 'anime' | 'manga'

export async function generateMetadata({ params }: { params: Promise<{ source: string; slug: string }> }): Promise<Metadata> {
  const { source, slug } = await params
  const title = slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  const kind = source === 'manga' ? 'manga' : 'anime'
  return { title: `${title} | Reel`, description: `Explore the story, characters, and details for ${title}, an ${kind} on Reel.` }
}

export default async function Page({ params }: { params: Promise<{ source: string; slug: string }> }) {
  const { source, slug } = await params
  if (source !== 'anime' && source !== 'manga') return <main className="flex min-h-screen items-center justify-center bg-[#090911] text-white"><p>We couldn&apos;t find that title.</p></main>
  return <AnimeMangaDetailPage source={source === 'anime' ? 'MAL' : 'MangaDex'} slug={slug} />
}
