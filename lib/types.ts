export type PreferredLanguage = 'ka' | 'en'

export type ListingCategory = 'Women' | 'Men' | 'Shoes' | 'Accessories' | 'Bags' | 'Jewelry' | 'Outerwear'

export type ListingCondition = 'New with tags' | 'Like new' | 'Good' | 'Fair'

export type ListingStatus = 'draft' | 'active' | 'reserved' | 'sold' | 'archived'

export type TbilisiDistrict =
  | 'Vake' | 'Saburtalo' | 'Vera' | 'Mtatsminda' | 'Old Tbilisi'
  | 'Didube' | 'Gldani' | 'Isani' | 'Krtsanisi' | 'Nadzaladevi' | 'Samgori' | 'Chughureti'

export type ListingSize =
  | 'XXS' | 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'One Size'
  | 'EU 35' | 'EU 36' | 'EU 37' | 'EU 38' | 'EU 39' | 'EU 40'
  | 'EU 41' | 'EU 42' | 'EU 43' | 'EU 44' | 'EU 45' | 'EU 46'

export interface Profile {
  user_id: string
  handle: string
  display_name: string
  avatar_url: string | null
  bio: string | null
  district: TbilisiDistrict
  preferred_language: PreferredLanguage
  created_at: string
  updated_at: string
}

export interface ListingImage {
  id: string
  listing_id: string
  image_url: string
  sort_order: number
}

export interface Listing {
  id: string
  seller_id: string
  title: string
  description: string
  price_gel: number
  category: ListingCategory
  size: ListingSize
  brand: string
  condition: ListingCondition
  color: string
  district: TbilisiDistrict
  status: ListingStatus
  created_at: string
  updated_at: string
}

export interface ListingWithDetails extends Listing {
  images: ListingImage[]
  seller: Profile
  is_favorite: boolean
  is_owner: boolean
}

export interface Conversation {
  id: string
  listing_id: string
  buyer_id: string
  seller_id: string
  last_message_at: string
  created_at: string
}

export interface ConversationWithDetails extends Conversation {
  listing: Pick<Listing, 'id' | 'title' | 'status' | 'price_gel'>
  counterpart: Pick<Profile, 'user_id' | 'handle' | 'display_name' | 'avatar_url'>
  last_message: { body: string } | null
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  body: string
  read_at: string | null
  created_at: string
}

export interface Favorite {
  user_id: string
  listing_id: string
  created_at: string
}
