'use client'

import { useState, useMemo } from 'react'
import { Search, X } from 'lucide-react'

interface Pattern {
  id: string
  title: string
  description: string
  color: string
  confidence: string
  validated: boolean
  signals: string[]
  protocol: string[]
  pattern: string
  examples: { context: string; response: string }[]
  anti_patterns: string[]
  industry_alignment: string
}

interface PatternSearchProps {
  patterns: Pattern[]
  onFilter: (filteredPatterns: Pattern[]) => void
}

export default function PatternSearch({ patterns, onFilter }: PatternSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedConfidence, setSelectedConfidence] = useState('')
  const [showValidatedOnly, setShowValidatedOnly] = useState(false)

  const colors = [...new Set(patterns.map(p => p.color))]
  const confidenceLevels = [...new Set(patterns.map(p => p.confidence))]

  const filteredPatterns = useMemo(() => {
    let filtered = patterns

    // Text search across multiple fields
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(pattern =>
        pattern.title.toLowerCase().includes(query) ||
        pattern.description.toLowerCase().includes(query) ||
        pattern.pattern.toLowerCase().includes(query) ||
        pattern.signals.some(signal => signal.toLowerCase().includes(query)) ||
        pattern.protocol.some(step => step.toLowerCase().includes(query))
      )
    }

    // Color filter
    if (selectedColor) {
      filtered = filtered.filter(pattern => pattern.color === selectedColor)
    }

    // Confidence filter
    if (selectedConfidence) {
      filtered = filtered.filter(pattern => pattern.confidence === selectedConfidence)
    }

    // Validated filter
    if (showValidatedOnly) {
      filtered = filtered.filter(pattern => pattern.validated)
    }

    return filtered
  }, [patterns, searchQuery, selectedColor, selectedConfidence, showValidatedOnly])

  // Update parent component whenever filters change
  useMemo(() => {
    onFilter(filteredPatterns)
  }, [filteredPatterns, onFilter])

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedColor('')
    setSelectedConfidence('')
    setShowValidatedOnly(false)
  }

  const hasActiveFilters = searchQuery || selectedColor || selectedConfidence || showValidatedOnly

  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-xl mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Search className="w-5 h-5 text-white" />
        <h3 className="text-lg font-semibold text-white">Search & Filter Patterns</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="ml-auto text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search patterns, descriptions, protocols..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/50"
          />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Color Filter */}
        <div>
          <label className="block text-sm text-slate-300 mb-2">Category</label>
          <select
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            className="w-full p-2 bg-black/30 border border-white/20 rounded text-white text-sm focus:outline-none focus:border-purple-500/50"
          >
            <option value="">All Categories</option>
            {colors.map(color => (
              <option key={color} value={color}>
                {color.charAt(0).toUpperCase() + color.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Confidence Filter */}
        <div>
          <label className="block text-sm text-slate-300 mb-2">Confidence Level</label>
          <select
            value={selectedConfidence}
            onChange={(e) => setSelectedConfidence(e.target.value)}
            className="w-full p-2 bg-black/30 border border-white/20 rounded text-white text-sm focus:outline-none focus:border-purple-500/50"
          >
            <option value="">All Levels</option>
            {confidenceLevels.map(level => (
              <option key={level} value={level}>
                {level.charAt(0).toUpperCase() + level.slice(1)} Confidence
              </option>
            ))}
          </select>
        </div>

        {/* Validated Toggle */}
        <div>
          <label className="block text-sm text-slate-300 mb-2">Validation Status</label>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showValidatedOnly}
              onChange={(e) => setShowValidatedOnly(e.target.checked)}
              className="sr-only"
            />
            <div className={`relative w-10 h-5 rounded-full transition-colors ${
              showValidatedOnly ? 'bg-green-500' : 'bg-slate-600'
            }`}>
              <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                showValidatedOnly ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </div>
            <span className="ml-2 text-sm text-slate-300">Validated Only</span>
          </label>
        </div>

        {/* Results Count */}
        <div className="flex items-end">
          <div className="text-sm text-slate-400">
            Showing {filteredPatterns.length} of {patterns.length} patterns
          </div>
        </div>
      </div>
    </div>
  )
}