'use client'

import { useState } from 'react'
import unifiedData from '@/data/unified-field-guides.json'
import normalizedData from '@/data/normalized-patterns.json'
import originalData from '@/data/field-guide.json'

type DataSource = 'unified' | 'normalized' | 'original'

interface Pattern {
  id: string
  title: string
  description: string
  pattern?: string
  signals?: string[]
  protocol?: string | string[]
  anti_patterns?: string[]
  confidence?: string
  color?: string
}

interface Collection {
  id: string
  title: string
  description?: string
  source?: string
  patterns?: Pattern[]
  [key: string]: unknown // Allow additional properties
}

interface DataStructure {
  collections: Collection[]
  statistics?: {
    total_patterns: number
    by_confidence?: {
      high?: number
      medium?: number
      low?: number
    }
    unique_collections?: number
  }
  meta?: {
    last_updated?: string
    [key: string]: unknown
  }
  [key: string]: unknown
}

export default function UnifiedFieldGuide() {
  const [currentSource, setCurrentSource] = useState<DataSource>('unified')
  const [activeCollectionId, setActiveCollectionId] = useState('')

  // Dynamic data switching
  const getCurrentData = () => {
    switch(currentSource) {
      case 'unified': return unifiedData
      case 'normalized': return normalizedData
      case 'original': return { collections: originalData.sections.map(s => ({
        ...s,
        patterns: [{
          id: s.id,
          title: s.title,
          description: s.description,
          pattern: s.pattern,
          signals: s.signals,
          protocol: Array.isArray(s.protocol) ? s.protocol.join(' ') : s.protocol,
          confidence: s.confidence,
          color: s.color
        }]
      }))}
      default: return unifiedData
    }
  }

  const data = getCurrentData() as DataStructure
  const collections: Collection[] = data.collections || []
  const activeCollection = activeCollectionId
    ? collections.find((c: Collection) => c.id === activeCollectionId)
    : collections[0]

  const getColorClass = (color?: string) => {
    const colors: Record<string, string> = {
      cyan: 'text-cyan-400 border-cyan-400/30',
      purple: 'text-purple-400 border-purple-400/30',
      green: 'text-green-400 border-green-400/30',
      yellow: 'text-yellow-400 border-yellow-400/30',
      red: 'text-red-400 border-red-400/30'
    }
    return colors[color || 'cyan'] || colors.cyan
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-mono mb-4">
            ▒▒ Unified Field Guide - Dynamic Data Test ▒▒
          </h1>

          {/* Data Source Switcher */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setCurrentSource('unified')}
              className={`px-4 py-2 rounded font-mono text-sm border ${
                currentSource === 'unified'
                  ? 'bg-cyan-900/50 border-cyan-400 text-cyan-400'
                  : 'border-gray-700 text-gray-400 hover:border-gray-600'
              }`}
            >
              Unified ({unifiedData.collections.length} collections)
            </button>
            <button
              onClick={() => setCurrentSource('normalized')}
              className={`px-4 py-2 rounded font-mono text-sm border ${
                currentSource === 'normalized'
                  ? 'bg-purple-900/50 border-purple-400 text-purple-400'
                  : 'border-gray-700 text-gray-400 hover:border-gray-600'
              }`}
            >
              HTML Artifacts ({normalizedData.collections.length} collections)
            </button>
            <button
              onClick={() => setCurrentSource('original')}
              className={`px-4 py-2 rounded font-mono text-sm border ${
                currentSource === 'original'
                  ? 'bg-green-900/50 border-green-400 text-green-400'
                  : 'border-gray-700 text-gray-400 hover:border-gray-600'
              }`}
            >
              Original JSONL (12 patterns)
            </button>
          </div>

          <p className="text-gray-400 text-sm">
            Testing dynamic data updates without rebuild. Current source: <span className="text-cyan-400">{currentSource}</span>
          </p>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Collection Selector */}
        <aside className="w-80 border-r border-gray-800 bg-gray-900/50 h-screen overflow-y-auto">
          <div className="p-4">
            <h2 className="text-sm font-mono text-gray-500 mb-3">
              ⏺ Collections ({collections.length})
            </h2>
            <div className="space-y-2">
              {collections.map(collection => (
                <button
                  key={collection.id}
                  onClick={() => setActiveCollectionId(collection.id)}
                  className={`w-full text-left p-3 rounded border transition-colors ${
                    activeCollection?.id === collection.id
                      ? 'bg-gray-800 border-cyan-400/50 text-cyan-400'
                      : 'border-gray-800 text-gray-400 hover:bg-gray-800/50 hover:border-gray-700'
                  }`}
                >
                  <div className="font-mono text-sm mb-1">{collection.title}</div>
                  <div className="text-xs text-gray-500">
                    {collection.patterns?.length || 0} patterns
                    {collection.source && <span className="ml-2">• {collection.source.slice(0, 20)}...</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content - Pattern Display */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeCollection ? (
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {activeCollection.title}
              </h2>
              {activeCollection.description && (
                <p className="text-gray-400 mb-6">{activeCollection.description}</p>
              )}

              {/* Pattern Count */}
              <div className="mb-6 text-sm text-gray-500">
                Showing {activeCollection.patterns?.length || 0} patterns
              </div>

              {/* Patterns */}
              <div className="space-y-4">
                {activeCollection.patterns?.map((pattern: Pattern) => (
                  <div
                    key={pattern.id}
                    className={`border border-gray-800 rounded-lg p-4 bg-gray-900/50 ${getColorClass(pattern.color).split(' ')[1]}`}
                  >
                    <h3 className={`text-lg font-bold mb-2 ${getColorClass(pattern.color).split(' ')[0]}`}>
                      {pattern.title}
                    </h3>

                    <p className="text-gray-300 mb-4">
                      {pattern.description}
                    </p>

                    {/* Pattern string (for original format compatibility) */}
                    {pattern.pattern && typeof pattern.pattern === 'string' && (
                      <div className="mb-4 p-2 bg-black/30 rounded border border-gray-800">
                        <code className="text-xs text-gray-400">{pattern.pattern}</code>
                      </div>
                    )}

                    {/* Signals */}
                    {pattern.signals && pattern.signals.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-mono text-yellow-400 mb-2">⏺ Signals</h4>
                        <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                          {pattern.signals.map((signal: string, idx: number) => (
                            <li key={idx}>{signal}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Protocol */}
                    {pattern.protocol && (
                      <div className="mb-4">
                        <h4 className="text-sm font-mono text-green-400 mb-2">⏺ Protocol</h4>
                        <p className="text-sm text-gray-300">
                          {Array.isArray(pattern.protocol) ? pattern.protocol.join(' ') : pattern.protocol}
                        </p>
                      </div>
                    )}

                    {/* Anti-patterns */}
                    {pattern.anti_patterns && pattern.anti_patterns.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-mono text-red-400 mb-2">⏺ Anti-patterns</h4>
                        <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                          {pattern.anti_patterns.map((anti: string, idx: number) => (
                            <li key={idx}>{anti}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Metadata */}
                    <div className="flex gap-2 text-xs">
                      <span className={`px-2 py-1 rounded bg-gray-800 ${getColorClass(pattern.color).split(' ')[0]}`}>
                        {pattern.confidence || 'medium'} confidence
                      </span>
                      {pattern.color && (
                        <span className="px-2 py-1 rounded bg-gray-800 text-gray-500">
                          {pattern.color}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-gray-500 text-center py-12">
              Select a collection to view patterns
            </div>
          )}
        </main>
      </div>

      {/* Statistics Footer */}
      {data.statistics && (
        <footer className="border-t border-gray-800 bg-black/50 p-4">
          <div className="max-w-7xl mx-auto flex justify-around text-xs text-gray-500">
            <span>Total: {data.statistics.total_patterns} patterns</span>
            <span>High confidence: {data.statistics.by_confidence?.high || 0}</span>
            <span>Collections: {data.statistics.unique_collections || collections.length}</span>
            <span>Data updated: {data.meta?.last_updated || 'Live'}</span>
          </div>
        </footer>
      )}
    </div>
  )
}