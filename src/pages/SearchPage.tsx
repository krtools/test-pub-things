import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  Search,
  SlidersHorizontal,
  FileText,
  Calendar,
  Clock,
  User,
  ArrowUpDown,
} from 'lucide-react'
import { store, useArticles } from '../store/researchStore'
import {
  getCategoryGradient,
  getStatusStyle,
  getStatusLabel,
  formatDate,
  CATEGORIES,
} from '../utils'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const articles = useArticles()

  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(
    searchParams.get('category') || ''
  )
  const [status, setStatus] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date')

  const results = useMemo(
    () => store.search({ query, category, status, sortBy }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [articles, query, category, status, sortBy]
  )

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Explore Research
        </h1>
        <p className="text-slate-500">
          Search and filter across all published research products
        </p>
      </div>

      {/* Search bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search publications, authors, topics..."
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <SlidersHorizontal className="w-4 h-4" />
          <span className="font-medium">Filters:</span>
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Statuses</option>
          <option value="published">Published</option>
          <option value="under-review">Under Review</option>
          <option value="draft">Draft</option>
        </select>
        <button
          onClick={() => setSortBy(sortBy === 'date' ? 'title' : 'date')}
          className="flex items-center gap-1.5 text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <ArrowUpDown className="w-3.5 h-3.5" />
          Sort: {sortBy === 'date' ? 'Latest' : 'A-Z'}
        </button>
        {(query || category || status) && (
          <button
            onClick={() => {
              setQuery('')
              setCategory('')
              setStatus('')
            }}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Results count */}
      <div className="text-sm text-slate-500 mb-4">
        {results.length} {results.length === 1 ? 'result' : 'results'}
        {query && (
          <span>
            {' '}
            for &ldquo;{query}&rdquo;
          </span>
        )}
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            No results found
          </h3>
          <p className="text-slate-500 text-sm">
            Try adjusting your search terms or filters
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.id}`}
              className="block bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-indigo-100 transition-all group"
            >
              <div className="flex gap-4">
                {/* Category indicator */}
                <div
                  className={`w-1 self-stretch rounded-full bg-gradient-to-b ${getCategoryGradient(article.category)}`}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1 block">
                        {article.category}
                      </span>
                      <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {article.title}
                      </h3>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${getStatusStyle(article.status)}`}
                    >
                      {getStatusLabel(article.status)}
                    </span>
                  </div>

                  <p className="text-sm text-slate-500 mb-3 line-clamp-2">
                    {article.abstract}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {article.authors.map((a) => a.name).join(', ')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(article.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime} min read
                    </span>
                    <div className="flex gap-1.5 ml-auto">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="bg-slate-50 text-slate-500 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
