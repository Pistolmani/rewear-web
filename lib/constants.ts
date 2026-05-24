import type { ListingCategory, ListingCondition, ListingStatus, TbilisiDistrict, ListingSize, PreferredLanguage } from './types'

export const LISTING_CATEGORIES: ListingCategory[] = [
  'Women', 'Men', 'Shoes', 'Accessories', 'Bags', 'Jewelry', 'Outerwear'
]

export const LISTING_CONDITIONS: ListingCondition[] = [
  'New with tags', 'Like new', 'Good', 'Fair'
]

export const LISTING_STATUSES: ListingStatus[] = [
  'draft', 'active', 'reserved', 'sold', 'archived'
]

export const TBILISI_DISTRICTS: TbilisiDistrict[] = [
  'Vake', 'Saburtalo', 'Vera', 'Mtatsminda', 'Old Tbilisi',
  'Didube', 'Gldani', 'Isani', 'Krtsanisi', 'Nadzaladevi', 'Samgori', 'Chughureti'
]

export const LISTING_SIZES: ListingSize[] = [
  'XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size',
  'EU 35', 'EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40',
  'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45', 'EU 46'
]

export const DEFAULT_DISTRICT: TbilisiDistrict = 'Vake'
export const DEFAULT_LANGUAGE: PreferredLanguage = 'ka'
export const MAX_LISTING_IMAGES = 8
export const MAX_MESSAGE_LENGTH = 1000

export const CATEGORY_LABELS: Record<ListingCategory, Record<PreferredLanguage, string>> = {
  Women: { en: 'Women', ka: 'ქალები' },
  Men: { en: 'Men', ka: 'კაცები' },
  Shoes: { en: 'Shoes', ka: 'ფეხსაცმელი' },
  Accessories: { en: 'Accessories', ka: 'აქსესუარები' },
  Bags: { en: 'Bags', ka: 'ჩანთები' },
  Jewelry: { en: 'Jewelry', ka: 'სამკაული' },
  Outerwear: { en: 'Outerwear', ka: 'ზედა ტანსაცმელი' },
}

export const CONDITION_LABELS: Record<ListingCondition, Record<PreferredLanguage, string>> = {
  'New with tags': { en: 'New with tags', ka: 'ახალი ეტიკეტით' },
  'Like new': { en: 'Like new', ka: 'თითქმის ახალი' },
  Good: { en: 'Good', ka: 'კარგი' },
  Fair: { en: 'Fair', ka: 'საშუალო' },
}

export const STATUS_LABELS: Record<ListingStatus, Record<PreferredLanguage, string>> = {
  draft: { en: 'Draft', ka: 'დრაფტი' },
  active: { en: 'Active', ka: 'აქტიური' },
  reserved: { en: 'Reserved', ka: 'დაჯავშნილი' },
  sold: { en: 'Sold', ka: 'გაყიდული' },
  archived: { en: 'Archived', ka: 'დამალული' },
}

export const DISTRICT_LABELS: Record<TbilisiDistrict, Record<PreferredLanguage, string>> = {
  Vake: { en: 'Vake', ka: 'ვაკე' },
  Saburtalo: { en: 'Saburtalo', ka: 'საბურთალო' },
  Vera: { en: 'Vera', ka: 'ვერა' },
  Mtatsminda: { en: 'Mtatsminda', ka: 'მთაწმინდა' },
  'Old Tbilisi': { en: 'Old Tbilisi', ka: 'ძველი თბილისი' },
  Didube: { en: 'Didube', ka: 'დიდუბე' },
  Gldani: { en: 'Gldani', ka: 'გლდანი' },
  Isani: { en: 'Isani', ka: 'ისანი' },
  Krtsanisi: { en: 'Krtsanisi', ka: 'კრწანისი' },
  Nadzaladevi: { en: 'Nadzaladevi', ka: 'ნაძალადევი' },
  Samgori: { en: 'Samgori', ka: 'სამგორი' },
  Chughureti: { en: 'Chughureti', ka: 'ჩუღურეთი' },
}
