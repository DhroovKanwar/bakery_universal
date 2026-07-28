export default function ShippingForm({ values, onChange, errors = {} }) {
  const set = (field) => (e) => onChange({ ...values, [field]: e.target.value })

  return (
    <div className="card-lux p-6 space-y-5">
      <h3 className="font-display text-lg text-ink">Shipping Address</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full name" error={errors.fullName}>
          <input className="input-lux" value={values.fullName} onChange={set('fullName')} placeholder="Jamie Rivera" />
        </Field>
        <Field label="Phone number" error={errors.phone}>
          <input className="input-lux" value={values.phone} onChange={set('phone')} placeholder="(555) 014-7733" />
        </Field>
      </div>

      <Field label="Street address" error={errors.address}>
        <input className="input-lux" value={values.address} onChange={set('address')} placeholder="214 Maple Street" />
      </Field>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Field label="City" error={errors.city}>
          <input className="input-lux" value={values.city} onChange={set('city')} placeholder="Brookhaven" />
        </Field>
        <Field label="State" error={errors.state}>
          <input className="input-lux" value={values.state} onChange={set('state')} placeholder="NY" />
        </Field>
        <Field label="ZIP code" error={errors.zip} className="col-span-2 sm:col-span-1">
          <input className="input-lux" value={values.zip} onChange={set('zip')} placeholder="11719" />
        </Field>
      </div>

      <Field label="Delivery notes (optional)">
        <textarea
          className="input-lux resize-none"
          rows={3}
          value={values.notes}
          onChange={set('notes')}
          placeholder="Gate code, preferred entrance, allergy notes…"
        />
      </Field>
    </div>
  )
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-semibold text-ink-soft mb-1.5">{label}</span>
      {children}
      {error && <span className="block text-xs text-berry mt-1">{error}</span>}
    </label>
  )
}
