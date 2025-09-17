'use client'

import { Search, GitBranch, Zap, Target, Timer, Users, Database, Brain, Bug, CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import fieldGuideData from '@/data/field-guide.json'
import PatternSearch from '@/components/PatternSearch'

const colorMap = {
  cyan: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30',
  purple: 'from-purple-500/20 to-pink-500/20 border-purple-500/30',
  green: 'from-green-500/20 to-emerald-500/20 border-green-500/30',
  yellow: 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30'
}

const iconMap = {
  'jsonl-line-extraction': Database,
  'todo-driven-development': CheckCircle2,
  'agent-specialization-strategy': Users,
  'plan-mode-strategic-thinking': Target,
  'context-marker-protocol': GitBranch,
  'parallel-tool-execution': Zap,
  'structured-output-formatting': Brain,
  'debugging-dual-state-avoidance': Bug,
  'cross-project-pattern-correlation': Search,
  'conversation-as-infrastructure': Database,
  'progressive-speed-trap-methodology': Timer,
  'error-recovery-investigation-pattern': Bug
}

export default function HomePage() {
  const { meta, sections } = fieldGuideData
  const [filteredSections, setFilteredSections] = useState(sections)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                ▒▒ {meta.title} ▒▒
              </h1>
              <p className="text-slate-300 max-w-2xl">
                {meta.description}
              </p>
            </div>
            <div className="text-right text-sm text-slate-400">
              <p>Extracted: {meta.extraction_date}</p>
              <p>{meta.pattern_count} Battle-Tested Patterns</p>
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
            <div className="text-2xl font-bold text-white">{meta.pattern_count}</div>
            <div className="text-slate-400">Patterns</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
            <div className="text-2xl font-bold text-white">{meta.data_sources.length}</div>
            <div className="text-slate-400">Data Sources</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
            <div className="text-2xl font-bold text-white">{sections.filter(s => s.validated).length}</div>
            <div className="text-slate-400">Validated</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
            <div className="text-2xl font-bold text-white">{sections.filter(s => s.confidence === 'high').length}</div>
            <div className="text-slate-400">High Confidence</div>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PatternSearch
          patterns={sections}
          onFilter={setFilteredSections}
        />
      </section>

      {/* Pattern Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-white mb-8">
          ⏺ Battle-Tested Patterns
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSections.map((pattern) => {
            const IconComponent = iconMap[pattern.id as keyof typeof iconMap] || Brain
            const gradientClass = colorMap[pattern.color as keyof typeof colorMap] || colorMap.cyan

            return (
              <Link
                key={pattern.id}
                href={`/pattern/${pattern.id}`}
                className="group block"
              >
                <div className={`
                  bg-gradient-to-br ${gradientClass}
                  border rounded-lg p-6 backdrop-blur-xl
                  hover:scale-[1.02] transition-all duration-300
                  hover:shadow-xl hover:shadow-purple-500/25
                `}>
                  <div className="flex items-start justify-between mb-4">
                    <IconComponent className="w-8 h-8 text-white/80" />
                    <div className="flex gap-2">
                      {pattern.validated && (
                        <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full border border-green-500/30">
                          Validated
                        </span>
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full border ${
                        pattern.confidence === 'high'
                          ? 'bg-green-500/20 text-green-300 border-green-500/30'
                          : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
                      }`}>
                        {pattern.confidence} confidence
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-white/90">
                    {pattern.title}
                  </h3>

                  <p className="text-sm text-slate-300 mb-4 line-clamp-3">
                    {pattern.description}
                  </p>

                  <div className="text-sm font-mono text-slate-400 mb-4 bg-black/20 p-2 rounded border">
                    {pattern.pattern}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      {pattern.signals.length} signals • {pattern.protocol.length} steps
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/60 group-hover:text-white/80 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Data Sources */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">
          ⏺ Data Sources
        </h2>
        <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl">
          <ul className="space-y-2">
            {meta.data_sources.map((source, index) => (
              <li key={index} className="text-slate-300 flex items-center">
                <span className="text-purple-400 mr-2">•</span>
                {source}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-xl mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-400">
            <p>Agentic Development Field Guide • Extracted from Claude Code Sessions</p>
            <p className="text-sm mt-2">Battle-tested patterns for AI-assisted development</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
