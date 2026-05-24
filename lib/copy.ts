import type { PreferredLanguage } from './types'

export const copy = {
  ka: {
    brand: 'Rewear',
    tagline: 'თბილისის პირველი fashion resale market',
    subtagline: 'იპოვე გამორჩეული ნივთები, განათავსე შენი გარდერობი, ისაუბრე მყიდველებთან.',
    searchPlaceholder: 'მოძებნე ბრენდი, ნივთი ან სტილი',
    sellCta: 'გაყიდე ახლავე',
    browseCta: 'ნივთების დათვალიერება',
    saved: 'რჩეულები',
    inbox: 'შეტყობინებები',
    profile: 'პროფილი',
    home: 'მთავარი',
    signIn: 'შესვლა',
    signUp: 'რეგისტრაცია',
    signOut: 'გასვლა',
    messageSeller: 'მისწერე გამყიდველს',
    save: 'შენახვა',
    unsave: 'წაშლა',
    editListing: 'რედაქტირება',
    markSold: 'გაყიდულად',
    archive: 'დამალვა',
    createListing: 'ახალი განცხადება',
    updateListing: 'შენახვა',
    yourCloset: 'ჩემი გარდერობი',
    yourInbox: 'ჩემი შეტყობინებები',
    discoverNow: 'აღმოაჩინე ახალი ნივთები თბილისში',
    feedEmpty: 'ჯერ ვერ ვიპოვეთ შესაბამისი ნივთები.',
    savedEmpty: 'რჩეულებში ჯერ არაფერია.',
    inboxEmpty: 'Inbox ცარიელია.',
    closetEmpty: 'გარდეროიბი ცარიელია.',
    authPrompt: 'შესვლით შეძლებ შენახვას, შეტყობინებებს და ნივთების დადებას.',
    filters: 'ფილტრები',
    sendMessage: 'გაგზავნა',
    noMessages: 'მესიჯები ჯერ არ არის.',
    pickupHint: 'გადახდა და ჩაბარება ხდება შეთანხმებით.',
    tbiHint: 'ოპტიმიზებულია თბილისისთვის.',
    profileSaved: 'პროფილი განახლდა',
    listingSaved: 'განცხადება შენახულია',
    listingCreated: 'განცხადება დამატებულია',
    conversationStarted: 'ჩატი მზად არის',
    georgian: 'ქართული',
    english: 'English',
    handle: 'სახელი (handle)',
    displayName: 'სახელი',
    avatarUrl: 'ფოტოს ბმული',
    bio: 'ბიო',
    district: 'უბანი',
    language: 'ენა',
    manageProfile: 'პროფილის რედაქტირება',
    publicCloset: 'გარდერობი',
    aboutSeller: 'გამყიდველი',
    category: 'კატეგორია',
    condition: 'მდგომარეობა',
    size: 'ზომა',
    status: 'სტატუსი',
    photos: 'ფოტოები',
    addPhoto: 'ფოტოს დამატება',
    addPhotoUrl: 'ფოტოს ბმული',
    title: 'სათაური',
    description: 'აღწერა',
    price: 'ფასი (₾)',
    color: 'ფერი',
    view: 'ნახვა',
    startConversation: 'ჩატი',
  },
  en: {
    brand: 'Rewear',
    tagline: 'A Tbilisi-first fashion resale market',
    subtagline: 'Discover standout pieces, list your closet, and message sellers directly.',
    searchPlaceholder: 'Search brand, piece, or aesthetic',
    sellCta: 'Sell now',
    browseCta: 'Browse listings',
    saved: 'Saved',
    inbox: 'Inbox',
    profile: 'Profile',
    home: 'Home',
    signIn: 'Sign in',
    signUp: 'Create account',
    signOut: 'Sign out',
    messageSeller: 'Message seller',
    save: 'Save',
    unsave: 'Unsave',
    editListing: 'Edit listing',
    markSold: 'Mark sold',
    archive: 'Archive',
    createListing: 'New listing',
    updateListing: 'Save changes',
    yourCloset: 'My closet',
    yourInbox: 'My inbox',
    discoverNow: 'Discover fresh finds across Tbilisi',
    feedEmpty: 'No listings match this filter yet.',
    savedEmpty: 'You have no saved items yet.',
    inboxEmpty: 'Your inbox is empty.',
    closetEmpty: 'No active listings yet.',
    authPrompt: 'Sign in to save items, message sellers, and list your wardrobe.',
    filters: 'Filters',
    sendMessage: 'Send',
    noMessages: 'No messages yet.',
    pickupHint: 'Payment and pickup arranged via chat.',
    tbiHint: 'Optimized for Tbilisi supply and discovery.',
    profileSaved: 'Profile saved',
    listingSaved: 'Listing saved',
    listingCreated: 'Listing created',
    conversationStarted: 'Conversation started',
    georgian: 'ქართული',
    english: 'English',
    handle: 'Handle',
    displayName: 'Display name',
    avatarUrl: 'Avatar URL',
    bio: 'Bio',
    district: 'District',
    language: 'Language',
    manageProfile: 'Manage profile',
    publicCloset: 'Closet',
    aboutSeller: 'Seller',
    category: 'Category',
    condition: 'Condition',
    size: 'Size',
    status: 'Status',
    photos: 'Photos',
    addPhoto: 'Add photo',
    addPhotoUrl: 'Photo URL',
    title: 'Title',
    description: 'Description',
    price: 'Price (₾)',
    color: 'Color',
    view: 'View',
    startConversation: 'Open chat',
  },
} as const

export type Copy = typeof copy['en']

export function getCopy(lang: PreferredLanguage): Copy {
  return copy[lang]
}

export function formatGel(amount: number, lang: PreferredLanguage): string {
  if (lang === 'ka') return `${amount} ₾`
  return `₾${amount}`
}

export function formatRelativeDate(dateStr: string, lang: PreferredLanguage): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return lang === 'ka' ? 'დღეს' : 'Today'
  if (diffDays === 1) return lang === 'ka' ? 'გუშინ' : 'Yesterday'
  if (diffDays < 7) return lang === 'ka' ? `${diffDays} დღის წინ` : `${diffDays} days ago`
  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7)
    return lang === 'ka' ? `${weeks} კვირის წინ` : `${weeks} week${weeks > 1 ? 's' : ''} ago`
  }
  const months = Math.floor(diffDays / 30)
  return lang === 'ka' ? `${months} თვის წინ` : `${months} month${months > 1 ? 's' : ''} ago`
}
