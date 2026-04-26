import EmptyList from '@/components/home/EmptyList'
import PropertiesList from '@/components/home/PropertiesList'
import { fetchFavorites } from '@/utils/actions'
import React, { Suspense } from 'react'

export const dynamic = 'force-dynamic'

async function FavoritesContent() {
  const favorites = await fetchFavorites()
  if (favorites.length === 0) {
    return <EmptyList />
  }
  return (
    <PropertiesList properties={favorites} />
  )
}

export default function FavoritesPage() {
  return (
    <Suspense>
      <FavoritesContent />
    </Suspense>
  )
}