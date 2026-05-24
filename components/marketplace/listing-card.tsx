'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Heart, Shirt } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import { formatGel, formatRelativeDate, getCopy } from '@/lib/copy'
import type { ListingWithDetails } from '@/lib/types'
import { useState } from 'react'

export function ListingCard({
  listing,
  onToggleFavorite,
}: {
  listing: ListingWithDetails & { cover_image_url?: string | null }
  onToggleFavorite?: (listingId: string, next: boolean) => void
}) {
  const { language } = useLanguage()
  const t = getCopy(language)
  const [optimisticFav, setOptimisticFav] = useState(listing.is_favorite)
  const coverUrl = listing.cover_image_url ?? listing.images?.[0]?.image_url ?? null

  const handleFav = () => {
    const next = !optimisticFav
    setOptimisticFav(next)
    onToggleFavorite?.(listing.id, next)
  }

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{ backgroundColor: 'white', border: '1px solid #EEE1D4' }}
    >
      {/* Image */}
      <div className="relative" style={{ height: 260, backgroundColor: '#F4ECE4' }}>
        {coverUrl ? (
          <Image src={coverUrl} alt={listing.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Shirt size={36} style={{ color: '#A53D2F' }} />
          </div>
        )}
        <button
          onClick={handleFav}
          className="absolute top-2 right-2 p-2 rounded-full"
          style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
        >
          <Heart
            size={18}
            style={{
              color: optimisticFav ? '#A53D2F' : '#9D8C7C',
              fill: optimisticFav ? '#A53D2F' : 'transparent',
            }}
          />
        </button>
      </div>
      {/* Info */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <div>
          <p className="font-semibold text-sm leading-snug" style={{ color: '#1F1A17' }}>{listing.title}</p>
          <p className="text-xs opacity-60 mt-0.5">{listing.brand} · {listing.size}</p>
          <p className="font-bold text-sm mt-1" style={{ color: '#A53D2F' }}>
            {formatGel(listing.price_gel, language)}
          </p>
        </div>
        <div className="flex items-center justify-between mt-auto pt-1" style={{ borderTop: '1px solid #F0E6DB' }}>
          <div>
            <p className="text-xs font-medium" style={{ color: '#1F1A17' }}>{listing.seller.display_name}</p>
            <p className="text-xs opacity-50">{listing.district} · {formatRelativeDate(listing.created_at, language)}</p>
          </div>
          <Link href={`/listings/${listing.id}`}>
            <Button size="sm" style={{ backgroundColor: '#A53D2F', color: 'white', border: 'none' }}>
              {t.view}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
