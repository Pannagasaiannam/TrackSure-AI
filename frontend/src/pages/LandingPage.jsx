import { Activity, ArrowRight, Brain, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import AttributionFlowSimulator from '../components/AttributionFlowSimulator'
import Card from '../components/Card'
import StatCard from '../components/StatCard'

const featureCards = [
  {
    title: 'AI Risk Detection',
    description: 'Detect blockers, coupon hijacks, and attribution conflicts before checkout.',
    icon: Brain,
  },
  {
    title: 'Attribution Analysis',
    description: 'Understand exactly which browsing behaviors can break cashback tracking.',
    icon: Activity,
  },
  {
    title: 'Tracking Simulator',
    description: 'Simulate end-to-end flows and identify where tracking breaks in the journey.',
    icon: TrendingUp,
  },
  {
    title: 'Smart Recommendations',
    description: 'Get concise next-best actions to improve payout reliability.',
    icon: ShieldCheck,
  },
]

function LandingPage() {
  return (
    <section className="fade-in space-y-12 py-24">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">
            <Sparkles size={14} />
            Affiliate Attribution Intelligence
          </span>
          <div className="space-y-4">
            <h1 className="text-5xl font-bold leading-tight text-slate-100">
              Predict Cashback Success Before You Shop
            </h1>
            <p className="max-w-2xl text-lg text-slate-400">
              Avoid cashback tracking failures with AI-powered affiliate attribution analysis.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/predict" className="btn-primary">
              Start Prediction
              <ArrowRight size={16} />
            </Link>
            <Link to="/dashboard" className="btn-secondary">
              View Live Dashboard
            </Link>
          </div>
        </div>

        <Card className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-400">Dashboard Preview</p>
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              Live
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs text-slate-500">Success Rate</p>
              <p className="mt-2 text-3xl font-bold text-emerald-300">92%</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs text-slate-500">Risk Alerts</p>
              <p className="mt-2 text-3xl font-bold text-amber-300">31</p>
            </div>
          </div>
          <p className="text-sm text-slate-400">
            Session-level prediction insights with issue detection and AI recommendations.
          </p>
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Attribution Stability</span>
              <span className="font-semibold text-slate-200">Excellent</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800">
              <div className="h-2 w-[88%] rounded-full bg-emerald-400" />
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">Performance Snapshot</h2>
        <p className="text-slate-400">Key platform metrics from recent prediction activity.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Predictions Analyzed" value="12.4K+" accent="text-blue-300" />
        <StatCard label="Average Success Rate" value="84.2%" accent="text-emerald-300" />
        <StatCard label="Risk Alerts Prevented" value="3.1K+" accent="text-amber-300" />
        <StatCard label="Merchants Supported" value="4 Major Stores" accent="text-slate-200" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">Core Features</h2>
        <p className="text-slate-400">Built to improve attribution confidence before every checkout.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featureCards.map(({ title, description, icon: Icon }) => (
          <Card key={title} hover>
            <span className="inline-flex rounded-xl border border-slate-800 bg-slate-950 p-3 text-blue-300">
              <Icon size={18} />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-slate-100">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
          </Card>
        ))}
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">Why Cashback Fails</h2>
        <p className="text-slate-400">
          Visualize the flow from CashKaro to cashback confirmation and see where failure points occur.
        </p>
      </div>
      <AttributionFlowSimulator adBlockerEnabled={false} couponExtensionEnabled={true} />
    </section>
  )
}

export default LandingPage
