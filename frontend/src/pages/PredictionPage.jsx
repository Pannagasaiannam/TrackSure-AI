import { useState } from 'react'
import { ChevronDown, Monitor, Sparkles, Smartphone } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import LoadingSpinner from '../components/LoadingSpinner'
import { predictCashback } from '../services/api'

const defaultForm = {
  merchant: 'Amazon',
  device: 'Desktop',
  browser: 'Chrome',
  ad_blocker: false,
  coupon_extension: false,
  multiple_tabs: false,
  visited_before_redirect: false,
}

const options = {
  merchant: ['Amazon', 'Flipkart', 'Myntra', 'Ajio'],
  device: ['Mobile', 'Desktop'],
  browser: ['Chrome', 'Safari', 'Edge', 'Firefox'],
}

const merchantLogo = {
  Amazon: 'AMZ',
  Flipkart: 'FLP',
  Myntra: 'MYN',
  Ajio: 'AJO',
}

const totalChecks = 4

function PredictionPage() {
  const [form, setForm] = useState(defaultForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSelectChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleToggle = (event) => {
    const { name, checked } = event.target
    setForm((previous) => ({ ...previous, [name]: checked }))
  }

  const submitPrediction = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      const result = await predictCashback(form)
      localStorage.setItem('tracksure-last-result', JSON.stringify(result))
      toast.success('Prediction generated successfully')
      navigate('/result', { state: { result } })
    } catch {
      toast.error('Prediction failed. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedChecks = [
    form.ad_blocker,
    form.coupon_extension,
    form.multiple_tabs,
    form.visited_before_redirect,
  ].filter(Boolean).length
  const progress = Math.round(((totalChecks - selectedChecks) / totalChecks) * 100)
  const dynamicInsights = [
    form.ad_blocker ? 'Ad blocker may prevent affiliate ping events from firing.' : null,
    form.coupon_extension ? 'Coupon extension can override attribution at the merchant stage.' : null,
    form.multiple_tabs ? 'Multiple tabs increase session collision risk before checkout.' : null,
    form.visited_before_redirect
      ? 'Visiting merchant before redirect can break affiliate continuity.'
      : null,
  ].filter(Boolean)

  return (
    <section className="fade-in py-24">
      <Card className="mx-auto max-w-[900px] space-y-8 bg-slate-900 p-8">
        <div className="space-y-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-100">Cashback Prediction Studio</h2>
            <p className="mt-2 text-sm text-slate-400">
              Configure your journey using premium controls and run the same prediction engine.
            </p>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>Session Readiness Score</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800">
              <div
                className="h-2 rounded-full bg-blue-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <form className="space-y-7" onSubmit={submitPrediction}>
          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-300">Merchant</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {options.merchant.map((merchant) => (
                <button
                  key={merchant}
                  type="button"
                  onClick={() => setForm((previous) => ({ ...previous, merchant }))}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    form.merchant === merchant
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-500">{merchantLogo[merchant]}</div>
                  <div className="mt-2 text-sm font-semibold text-slate-100">{merchant}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-300">Device</p>
            <div className="inline-flex rounded-2xl border border-slate-800 bg-slate-950 p-1">
              {options.device.map((device) => (
                <button
                  key={device}
                  type="button"
                  onClick={() => setForm((previous) => ({ ...previous, device }))}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                    form.device === device
                      ? 'bg-blue-500/20 text-blue-200'
                      : 'text-slate-300 hover:text-slate-100'
                  }`}
                >
                  {device === 'Desktop' ? <Monitor size={15} /> : <Smartphone size={15} />}
                  {device}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-300">Browser</span>
            <div className="relative">
              <select
                name="browser"
                value={form.browser}
                onChange={handleSelectChange}
                className="w-full appearance-none rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm font-medium text-slate-100 outline-none transition focus:border-blue-500"
              >
                {options.browser.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['ad_blocker', 'Ad Blocker'],
              ['coupon_extension', 'Coupon Extension Used'],
              ['multiple_tabs', 'Multiple Shopping Tabs Open'],
              ['visited_before_redirect', 'Visited Merchant Before Redirect'],
            ].map(([name, label]) => (
              <label
                key={name}
                className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 transition hover:border-slate-700"
              >
                <span className="text-sm font-medium text-slate-300">{label}</span>
                <span className="switch-track" data-checked={form[name] ? 'true' : 'false'}>
                  <input
                    type="checkbox"
                    name={name}
                    checked={form[name]}
                    onChange={handleToggle}
                    className="sr-only"
                  />
                </span>
              </label>
            ))}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary min-h-11 w-full disabled:opacity-70">
            {isSubmitting ? <LoadingSpinner label="Generating AI prediction..." /> : 'Analyze Cashback Risk'}
          </button>
        </form>

        <Card>
          <div className="mb-3 flex items-center gap-2">
            <Sparkles size={16} className="text-blue-300" />
            <p className="text-sm font-semibold text-slate-300">Live Session Insights</p>
          </div>
          <div className="space-y-2">
            {dynamicInsights.length ? (
              dynamicInsights.map((insight) => (
                <p key={insight} className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300">
                  {insight}
                </p>
              ))
            ) : (
              <p className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                Your current setup looks clean for attribution reliability.
              </p>
            )}
          </div>
        </Card>
      </Card>
    </section>
  )
}

export default PredictionPage
