'use client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import { getCopy } from '@/lib/copy'

export function AuthPromptCard() {
  const { language } = useLanguage()
  const t = getCopy(language)
  return (
    <div className="rounded-2xl p-6 space-y-3" style={{ backgroundColor: 'white', border: '1px solid #EEE1D4' }}>
      <h3 className="font-bold text-lg">{t.signIn}</h3>
      <p className="text-sm opacity-70">{t.authPrompt}</p>
      <div className="flex gap-2">
        <Button asChild style={{ backgroundColor: '#A53D2F', color: 'white', border: 'none' }}>
          <Link href="/sign-in">{t.signIn}</Link>
        </Button>
        <Button asChild variant="outline" style={{ color: '#1F1A17', borderColor: '#EEE1D4' }}>
          <Link href="/sign-up">{t.signUp}</Link>
        </Button>
      </div>
    </div>
  )
}
