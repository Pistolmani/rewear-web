export function EmptyState({ message }: { message: string }) {
  return (
    <div
      className="rounded-2xl p-8 text-center"
      style={{ backgroundColor: 'white', border: '1px solid #EEE1D4' }}
    >
      <p className="text-sm opacity-60">{message}</p>
    </div>
  )
}
