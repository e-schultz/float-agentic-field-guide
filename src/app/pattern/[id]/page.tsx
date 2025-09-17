import { ArrowLeft, CheckCircle2, AlertTriangle, Info, Code, Lightbulb, X } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import fieldGuideData from '@/data/field-guide.json'

const colorMap = {
  cyan: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-300',
  purple: 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-300',
  green: 'from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-300',
  yellow: 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30 text-yellow-300'
}

interface PageProps {
  params: {
    id: string
  }
}

export default function PatternDetailPage({ params }: PageProps) {
  const pattern = fieldGuideData.sections.find(p => p.id === params.id)

  if (!pattern) {
    notFound()
  }

  const gradientClass = colorMap[pattern.color as keyof typeof colorMap] || colorMap.cyan
  const [gradientBg, borderColor] = gradientClass.split(' ')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link
              href="/"
              className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Field Guide
            </Link>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                ▒▒ {pattern.title} ▒▒
              </h1>
              <p className="text-slate-300 text-lg">
                {pattern.description}
              </p>
            </div>

            <div className="flex gap-2">
              {pattern.validated && (
                <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full border border-green-500/30">
                  ✓ Validated
                </span>
              )}
              <span className={`text-xs px-3 py-1 rounded-full border ${
                pattern.confidence === 'high'
                  ? 'bg-green-500/20 text-green-300 border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
              }`}>
                {pattern.confidence} confidence
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Core Pattern */}
        <section className={`bg-gradient-to-br ${gradientBg} border ${borderColor} rounded-lg p-6 backdrop-blur-xl`}>
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Code className="w-5 h-5" />
            Core Pattern
          </h2>
          <p className="font-mono text-white bg-black/30 p-4 rounded border">
            {pattern.pattern}
          </p>
        </section>

        {/* Signals */}
        <section className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Info className="w-5 h-5" />
            When to Use This Pattern
          </h2>
          <ul className="space-y-2">
            {pattern.signals.map((signal, index) => (
              <li key={index} className="text-slate-300 flex items-start gap-2">
                <span className="text-blue-400 mt-1">⏺</span>
                {signal}
              </li>
            ))}
          </ul>
        </section>

        {/* Protocol Steps */}
        <section className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Implementation Protocol
          </h2>
          <ol className="space-y-3">
            {pattern.protocol.map((step, index) => (
              <li key={index} className="text-slate-300 flex items-start gap-3">
                <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs font-mono min-w-[2rem] text-center">
                  {index + 1}
                </span>
                <span className="flex-1">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Examples */}
        <section className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Real-World Examples
          </h2>
          <div className="space-y-4">
            {pattern.examples.map((example, index) => (
              <div key={index} className="border border-white/10 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-300 mb-2">
                  Context: {example.context}
                </h3>
                <div className="bg-black/30 p-3 rounded font-mono text-sm text-slate-400">
                  {example.response}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Anti-Patterns */}
        <section className="bg-red-500/5 border border-red-500/20 rounded-lg p-6 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <X className="w-5 h-5 text-red-400" />
            What NOT to Do (Anti-Patterns)
          </h2>
          <ul className="space-y-2">
            {pattern.anti_patterns.map((antiPattern, index) => (
              <li key={index} className="text-slate-300 flex items-start gap-2">
                <span className="text-red-400 mt-1">✗</span>
                {antiPattern}
              </li>
            ))}
          </ul>
        </section>

        {/* Industry Alignment */}
        <section className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Industry Alignment
          </h2>
          <p className="text-slate-300 leading-relaxed">
            {pattern.industry_alignment}
          </p>
        </section>

        {/* Navigation */}
        <div className="flex justify-center pt-8">
          <Link
            href="/"
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Patterns
          </Link>
        </div>
      </div>
    </div>
  )
}

// Generate static params for all patterns
export function generateStaticParams() {
  return fieldGuideData.sections.map((pattern) => ({
    id: pattern.id,
  }))
}