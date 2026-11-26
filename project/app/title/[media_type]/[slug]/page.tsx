import type { Metadata } from 'next'
import { MediaDetailPage, MediaNotFound } from '@/components/media-detail-page'

type MediaType = 'movie' | 'tv'

export async function generateMetadata({ params }: { params: Promise<{ media_type: string; slug: string }> }): Promise<Metadata> {
  const { media_type, slug } = await params
  const title = slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  const kind = media_type === 'tv' ? 'Series' : 'Movie'
  return { title: `${title} | Reel`, description: `Explore the cast, story, and details for ${title}, a ${kind.toLowerCase()} on Reel.` }
}

export default async function Page({ params }: { params: Promise<{ media_type: string; slug: string }> }) {
  const { media_type, slug } = await params
  if (media_type !== 'movie' && media_type !== 'tv') return <MediaNotFound />
  return <MediaDetailPage media_type={media_type as MediaType} slug={slug} />
}
