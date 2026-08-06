import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import carService, { type CarMake, type CarModel } from '../services/carService'
import { useCity } from '../context/CityContext'

const initialForm = { name: '', phone: '', carBrand: '', carModel: '', vehicleNumber: '' }

interface BookingFormProps {
  service?: string
  submitLabel?: string
  onSuccess?: () => void
}

function getOptionLabel(item: CarMake | CarModel) {
  return item.name || item.label || item.title || `Option ${item.id}`
}

export default function BookingForm({ service, submitLabel = 'Confirm booking request', onSuccess }: BookingFormProps) {
  const location = useLocation()
  const { selectedCity } = useCity()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [carMakes, setCarMakes] = useState<CarMake[]>([])
  const [carModels, setCarModels] = useState<CarModel[]>([])
  const [isLoadingMakes, setIsLoadingMakes] = useState(false)
  const [isLoadingModels, setIsLoadingModels] = useState(false)

  const utmParams = React.useMemo(() => {
    try {
      const params = new URLSearchParams(location.search)
      return {
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
      }
    } catch {
      return { utm_source: '', utm_medium: '', utm_campaign: '' }
    }
  }, [location.search])

  useEffect(() => {
    const loadMakes = async () => {
      setIsLoadingMakes(true)
      try {
        const makes = await carService.getCarMakes()
        setCarMakes(makes as CarMake[])
      } catch (error) {
        console.error('Failed to load car makes', error)
      } finally {
        setIsLoadingMakes(false)
      }
    }

    loadMakes()
  }, [])

  function set(field: keyof typeof initialForm) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  async function handleBrandChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const selectedBrand = e.target.value
    setForm((prev) => ({ ...prev, carBrand: selectedBrand, carModel: '' }))
    setCarModels([])

    if (!selectedBrand) return

    setIsLoadingModels(true)
    try {
      const models = await carService.getCarModels(selectedBrand)
      setCarModels(models as CarModel[])
    } catch (error) {
      console.error('Failed to load car models', error)
    } finally {
      setIsLoadingModels(false)
    }
  }

  function normalizePayloadCity(city: string): string {
    if (city.toLowerCase().includes('delhi')) return 'Delhi'
    return city
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')

    try {
      const resolvedCity = typeof window !== 'undefined' ? window.localStorage.getItem('carqure_selected_city') || selectedCity || 'Chennai' : selectedCity || 'Chennai'
      const payloadCity = normalizePayloadCity(resolvedCity)

      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        modelId: Number(form.carModel || 0),
        registrationNo: form.vehicleNumber.trim(),
        fuelType: 'Petrol',
        transmission: 'Manual',
        serviceId: 2,
        packageId: 5,
        pincode: new URLSearchParams(location.search).get('pincode') || '',
        source: 'app',
        city: payloadCity,
        utm_source: utmParams.utm_source,
        utm_medium: utmParams.utm_medium,
        utm_campaign: utmParams.utm_campaign,
        vehicleNumber: form.vehicleNumber.trim(),
      }

      await carService.createBooking(payload)
      setStatus('success')
      setForm(initialForm)
      setCarModels([])
      onSuccess?.()
    } catch (error) {
      console.error('Booking submission failed', error)
      setStatus('idle')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl bg-brand-tint p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-accent/15 text-2xl">✓</div>
        <p className="mt-4 font-bold text-brand-ink">Request received!</p>
        <p className="mt-2 text-sm text-brand-ink-soft">Our team will call you shortly to confirm your pickup slot.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-dark"
        >
          Book another
        </button>
      </div>
    )
  }

  const inputClass =
    'w-full rounded-xl border border-brand-surface-2 bg-brand-surface px-4 py-3 text-brand-ink outline-none transition focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/20'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor={`bf-name-${service ?? 'general'}`} className="mb-1.5 block text-sm font-medium text-brand-ink-soft">Name</label>
        <input id={`bf-name-${service ?? 'general'}`} required value={form.name} onChange={set('name')} placeholder="Your name" className={inputClass} />
      </div>
      <div>
        <label htmlFor={`bf-phone-${service ?? 'general'}`} className="mb-1.5 block text-sm font-medium text-brand-ink-soft">Phone number</label>
        <input
          id={`bf-phone-${service ?? 'general'}`}
          required
          type="tel"
          pattern="[0-9+\s-]{10,15}"
          value={form.phone}
          onChange={set('phone')}
          placeholder="+91 XXXXX XXXXX"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor={`bf-brand-${service ?? 'general'}`} className="mb-1.5 block text-sm font-medium text-brand-ink-soft">Car brand</label>
        <select id={`bf-brand-${service ?? 'general'}`} required value={form.carBrand} onChange={handleBrandChange} className={inputClass}>
          <option value="" disabled>{isLoadingMakes ? 'Loading brands…' : 'Select your car brand'}</option>
          {carMakes.map((brand) => (
            <option key={brand.id} value={String(brand.id)}>{getOptionLabel(brand)}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`bf-model-${service ?? 'general'}`} className="mb-1.5 block text-sm font-medium text-brand-ink-soft">Car model</label>
        <select id={`bf-model-${service ?? 'general'}`} required value={form.carModel} onChange={set('carModel')} className={inputClass} disabled={!form.carBrand || isLoadingModels}>
          <option value="" disabled>{isLoadingModels ? 'Loading models…' : form.carBrand ? 'Select your car model' : 'Choose a brand first'}</option>
          {carModels.map((model) => (
            <option key={model.id} value={String(model.id)}>{getOptionLabel(model)}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`bf-vehicle-${service ?? 'general'}`} className="mb-1.5 block text-sm font-medium text-brand-ink-soft">
          Vehicle number <span className="text-brand-ink-mute">(optional)</span>
        </label>
        <input
          id={`bf-vehicle-${service ?? 'general'}`}
          value={form.vehicleNumber}
          onChange={set('vehicleNumber')}
          placeholder="TN 01 AB 1234"
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex self-start rounded-full bg-brand-primary px-5 py-4 text-sm font-bold text-white shadow-cta transition duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-dark disabled:opacity-60"
      >
        {status === 'submitting' ? 'Booking…' : submitLabel}
      </button>
      <p className="text-center text-xs text-brand-ink-mute">
        Still confused what to select? Call us at{' '}
        <a href="tel:+919445594488" className="font-semibold text-brand-primary">+91 94455 94488</a>
      </p>
    </form>
  )
}
