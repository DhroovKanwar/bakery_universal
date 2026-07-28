const TIME_SLOTS = ['9:00 AM – 12:00 PM', '12:00 PM – 3:00 PM', '3:00 PM – 6:00 PM']

function nextDays(count) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i + 1)
    return d
  })
}

export default function DeliveryDate({ selectedDate, onSelectDate, selectedSlot, onSelectSlot }) {
  const days = nextDays(6)

  return (
    <div className="card-lux p-6 space-y-5">
      <h3 className="font-display text-lg text-ink">Delivery Date</h3>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
        {days.map((d) => {
          const key = d.toDateString()
          const active = selectedDate === key
          return (
            <button
              key={key}
              onClick={() => onSelectDate(key)}
              className={`flex flex-col items-center rounded-xl border py-3 transition-colors ${
                active ? 'border-ink bg-ink text-cream-50' : 'border-line text-ink-soft hover:border-ink/40'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wide">
                {d.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              <span className="text-lg font-display mt-0.5">{d.getDate()}</span>
            </button>
          )
        })}
      </div>

      <div>
        <span className="block text-xs font-semibold text-ink-soft mb-2.5">Preferred time slot</span>
        <div className="flex flex-col sm:flex-row gap-2.5">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              onClick={() => onSelectSlot(slot)}
              className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                selectedSlot === slot ? 'border-gold bg-gold/10 text-ink' : 'border-line text-ink-soft hover:border-ink/30'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
