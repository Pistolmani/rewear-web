import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export function LabeledInput({
  label,
  value,
  onChange,
  multiline,
  placeholder,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  placeholder?: string
  type?: string
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-semibold" style={{ color: '#1F1A17' }}>{label}</label>
      {multiline ? (
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          style={{ borderColor: '#EEE1D4' }}
        />
      ) : (
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{ borderColor: '#EEE1D4' }}
        />
      )}
    </div>
  )
}
