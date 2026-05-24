'use client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import { getCopy } from '@/lib/copy'

export function HeroPanel() {
  const { language } = useLanguage()
  const t = getCopy(language)
  return (
    <div className="rounded-2xl p-8 space-y-4" style={{ backgroundColor: '#A53D2F' }}>
      <h2 className="text-2xl font-bold text-white">{t.tagline}</h2>
      <p className="text-white/80 max-w-xl">{t.subtagline}</p>
      <div className="flex flex-wrap gap-2 items-center">
        <Button asChild style={{ backgroundColor: 'white', color: '#A53D2F', border: 'none' }}>
          <Link href="/sell">{t.sellCta}</Link>
        </Button>
        <p className="text-white/70 text-sm">{t.pickupHint}</p>
      </div>
    </div>
  )
}
