import { ArrowDown } from 'lucide-react'
import Card from './Card'

function FlowNode({ label, state = 'ok' }) {
  const styles = {
    ok: {
      dot: 'bg-emerald-500',
      badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/40',
      card: 'border-slate-800 bg-slate-950',
      text: 'Tracking Active',
    },
    warning: {
      dot: 'bg-amber-500',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/40',
      card: 'border-amber-500/40 bg-amber-500/10',
      text: 'Signal Risk',
    },
    broken: {
      dot: 'bg-rose-500',
      badge: 'bg-rose-500/10 text-rose-300 border-rose-500/40',
      card: 'border-rose-500/40 bg-rose-500/10',
      text: 'Tracking Break',
    },
  }

  const current = styles[state]

  return (
    <div className={`rounded-2xl border px-4 py-3 transition-all duration-300 ${current.card}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold text-slate-100">{label}</p>
        <span className={`h-2.5 w-2.5 rounded-full ${current.dot} animate-pulse`} />
      </div>
      <span
        className={`mt-2 inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${current.badge}`}
      >
        {current.text}
      </span>
    </div>
  )
}

function FlowArrow({ broken = false, reason = '' }) {
  return (
    <div className="flex flex-col items-center">
      <ArrowDown
        size={18}
        className={`my-1 transition-all duration-300 ${
          broken ? 'text-rose-500 animate-bounce' : 'text-blue-400 animate-pulse'
        }`}
      />
      {broken ? (
        <p className="mb-1 rounded-full bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
          {reason}
        </p>
      ) : null}
    </div>
  )
}

function AttributionFlowSimulator({ adBlockerEnabled, couponExtensionEnabled }) {
  const breakAtNetwork = adBlockerEnabled
  const breakAtMerchant = couponExtensionEnabled

  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-100">Why Cashback Fails - Attribution Simulator</h3>
        <p className="mt-1 text-sm text-slate-400">
          Live affiliate tracking path from click to confirmation.
        </p>
      </div>

      <div className="mx-auto max-w-xs">
        <FlowNode label="CashKaro" state="ok" />
        <FlowArrow broken={breakAtNetwork} reason="Ad Blocker blocks tracking ping" />
        <FlowNode
          label="Affiliate Network"
          state={breakAtNetwork ? 'broken' : breakAtMerchant ? 'warning' : 'ok'}
        />
        <FlowArrow broken={breakAtMerchant} reason="Coupon Extension overrides attribution" />
        <FlowNode label="Merchant" state={breakAtMerchant ? 'broken' : 'ok'} />
        <FlowArrow broken={false} />
        <FlowNode label="Purchase" state={breakAtNetwork || breakAtMerchant ? 'warning' : 'ok'} />
        <FlowArrow broken={false} />
        <FlowNode label="Cashback Confirmed" state={breakAtNetwork || breakAtMerchant ? 'warning' : 'ok'} />
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-slate-400">
        <p>
          <span className="font-semibold text-slate-200">Legend:</span> Green = healthy tracking, Amber
          = at risk, Red = likely break in attribution chain.
        </p>
      </div>
    </Card>
  )
}

export default AttributionFlowSimulator
