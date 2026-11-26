import LibraryPage from '@/components/library-page'

export const metadata = {
  title: 'My Library — Reel',
  description: 'Track your movies, series, anime, and manga in one place.',
}

type LibraryRouteProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function Page({ searchParams }: LibraryRouteProps) {
  const params = await searchParams
  return <LibraryPage initialStatus={typeof params.status === 'string' ? params.status : 'All'} />
}
