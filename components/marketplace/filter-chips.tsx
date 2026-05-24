'use client'
import { Button } from '@/components/ui/button'

export function FilterChips<T extends string>({
  items,
  selectedValue,
  onSelect,
  getLabel,
  allLabel = 'All',
}: {
  items: readonly T[]
  selectedValue?: T
  onSelect: (value?: T) => void
  getLabel: (item: T) => string
  allLabel?: string
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onSelect(undefined)}
        style={{
          backgroundColor: !selectedValue ? '#A53D2F' : 'white',
          color: !selectedValue ? 'white' : '#1F1A17',
          border: '1px solid #EEE1D4',
        }}
      >
        {allLabel}
      </Button>
      {items.map((item) => (
        <Button
          key={item}
          variant="ghost"
          size="sm"
          onClick={() => onSelect(item === selectedValue ? undefined : item)}
          style={{
            backgroundColor: selectedValue === item ? '#A53D2F' : 'white',
            color: selectedValue === item ? 'white' : '#1F1A17',
            border: '1px solid #EEE1D4',
          }}
        >
          {getLabel(item)}
        </Button>
      ))}
    </div>
  )
}
