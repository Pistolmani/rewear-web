'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Shirt, Plus, Heart, MessageCircle, User, Languages, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import { getCopy } from '@/lib/copy'
import { createClient } from '@/lib/supabase/client'
import type { User as SupabaseUser } from '@supabase/supabase-js'

// accepts user prop from server components
export function Navbar({ user }: { user: SupabaseUser | null }) {
  const { language, setLanguage } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const t = getCopy(language)
  const supabase = createClient()

  const navLinks = [
    { href: '/', label: t.home },
    { href: '/sell', label: t.sellCta, icon: Plus },
    { href: '/saved', label: t.saved, icon: Heart },
    { href: '/inbox', label: t.inbox, icon: MessageCircle },
    { href: '/profile', label: t.profile, icon: User },
  ]

  return (
    <header style={{ backgroundColor: '#F6E7D8', borderColor: '#E8CFB3' }} className="border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3">
        {/* Top row: brand + actions */}
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div style={{ backgroundColor: '#A53D2F' }} className="w-9 h-9 rounded-full flex items-center justify-center">
              <Shirt className="w-4 h-4 text-white" />
            </div>
            <div>
              <p style={{ color: '#1F1A17' }} className="font-bold text-sm leading-none">Rewear</p>
              <p style={{ color: '#1F1A17' }} className="text-xs opacity-60 leading-none">Tbilisi-first fashion resale</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              style={{ backgroundColor: 'white', color: '#1F1A17', borderColor: '#E8CFB3' }}
              onClick={() => setLanguage(language === 'ka' ? 'en' : 'ka')}
            >
              <Languages className="w-4 h-4 mr-1" />
              {language === 'ka' ? t.english : t.georgian}
            </Button>
            {user ? (
              <Button
                variant="outline"
                size="sm"
                style={{ backgroundColor: 'white', color: '#1F1A17', borderColor: '#E8CFB3' }}
                onClick={async () => {
                  await supabase.auth.signOut()
                  router.refresh()
                  router.push('/')
                }}
              >
                <LogOut className="w-4 h-4 mr-1" />
                {t.signOut}
              </Button>
            ) : (
              <Button
                asChild
                size="sm"
                style={{ backgroundColor: '#A53D2F', color: 'white', border: 'none' }}
              >
                <Link href="/sign-in">{t.signIn}</Link>
              </Button>
            )}
          </div>
        </div>
        {/* Bottom row: nav links */}
        <nav className="flex items-center gap-1 flex-wrap">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link key={href} href={href}>
                <Button
                  variant="ghost"
                  size="sm"
                  style={{
                    backgroundColor: active ? 'white' : 'transparent',
                    color: '#1F1A17',
                  }}
                  className="gap-1"
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {label}
                </Button>
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
