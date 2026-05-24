import { Separator } from '@/components/ui/separator'

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="space-y-1">
      <h2 className="text-xl font-bold" style={{ color: '#1F1A17' }}>{title}</h2>
      {subtitle && <p className="text-sm opacity-65">{subtitle}</p>}
      <Separator style={{ backgroundColor: '#EEE1D4' }} />
    </div>
  )
}
