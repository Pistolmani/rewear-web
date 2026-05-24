import { createClient } from '@/lib/supabase/server'
import { HomeFeed } from './home-feed'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch listings with seller info and cover images
  const { data: listings } = await supabase
    .from('listings')
    .select(`
      *,
      seller:profiles!listings_seller_id_fkey(*),
      images:listing_images(*)
    `)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(60)

  // Get user favorites if logged in
  let favoriteIds: string[] = []
  if (user) {
    const { data: favs } = await supabase
      .from('favorites')
      .select('listing_id')
      .eq('user_id', user.id)
    favoriteIds = favs?.map(f => f.listing_id) ?? []
  }

  const enriched = (listings ?? []).map(l => ({
    ...l,
    cover_image_url: l.images?.sort((a: any, b: any) => a.sort_order - b.sort_order)[0]?.image_url ?? null,
    is_favorite: favoriteIds.includes(l.id),
    is_owner: user?.id === l.seller_id,
  }))

  return <HomeFeed initialListings={enriched} userId={user?.id ?? null} />
}
