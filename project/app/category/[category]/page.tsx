import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CategoryPage } from '@/components/category-page'

const categories = ['movies', 'series', 'anime', 'manga'] as const

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  if (!categories.includes(category as (typeof categories)[number])) return { title: 'Not found | Reel' }
  const title = category.charAt(0).toUpperCase() + category.slice(1)
  return { title: `${title} | Reel`, description: `Browse and discover ${category} on Reel.` }
}

export default async function Page({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  if (!categories.includes(category as (typeof categories)[number])) notFound()
  return <CategoryPage category={category as (typeof categories)[number]} />
}
