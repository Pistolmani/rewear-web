import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/marketplace/navbar'

export default async function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FCF8F3' }}>
      <Navbar user={user} />
      <main className="max-w-6xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  )
}
