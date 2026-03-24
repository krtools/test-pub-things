import { Link } from 'react-router-dom'
import {
  FileText,
  Users,
  Layers,
  TrendingUp,
  ArrowRight,
  Search,
} from 'lucide-react'
import FeaturedArticle from '../components/FeaturedArticle'
import ArticleCard from '../components/ArticleCard'
import { store, useArticles } from '../store/researchStore'
import { getCategoryGradient } from '../utils'

export default function HomePage() {
  const articles = useArticles()
  const featured = store.getFeatured()[0]
  const latest = articles
    .filter((a) => a.id !== featured?.id)
    .slice(0, 6)
  const categories = store.getCategories()
  const trendingTags = store.getAllTags().slice(0, 10)

  const stats = [
    {
      icon: FileText,
      label: 'Publications',
      value: articles.length,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      icon: Users,
      label: 'Researchers',
      value: 23,
      color: 'bg-violet-50 text-violet-600',
    },
    {
      icon: Layers,
      label: 'Departments',
      value: 8,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: TrendingUp,
      label: 'This Month',
      value: articles.filter((a) => a.createdAt >= '2026-03-01').length,
      color: 'bg-amber-50 text-amber-600',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Hero */}
      {featured && <FeaturedArticle article={featured} />}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
        {stats.map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3 hover:shadow-sm transition-shadow"
          >
            <div
              className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{value}</div>
              <div className="text-xs text-slate-500">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main content + sidebar */}
      <div className="flex gap-8">
        {/* Articles grid */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Latest Research
            </h2>
            <Link
              to="/explore"
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {latest.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 space-y-6">
          {/* Search CTA */}
          <Link
            to="/explore"
            className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-sm transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
              <Search className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Explore Research
              </div>
              <div className="text-xs text-slate-400">
                Search all publications
              </div>
            </div>
          </Link>

          {/* Categories */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Research Areas
            </h3>
            <div className="space-y-2">
              {categories.map(([category, count]) => (
                <Link
                  key={category}
                  to={`/explore?category=${encodeURIComponent(category)}`}
                  className="flex items-center justify-between py-1.5 text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${getCategoryGradient(category)}`}
                    />
                    <span>{category}</span>
                  </div>
                  <span className="text-xs text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">
                    {count}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Trending Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {trendingTags.map(([tag, count]) => (
                <Link
                  key={tag}
                  to={`/explore?q=${encodeURIComponent(tag)}`}
                  className="text-xs bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 px-2.5 py-1.5 rounded-lg transition-colors"
                >
                  {tag}
                  <span className="text-slate-400 ml-1">{count}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Publish CTA */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl p-5 text-white">
            <h3 className="font-semibold mb-2">Share Your Research</h3>
            <p className="text-sm text-indigo-100 mb-4 leading-relaxed">
              Publish your findings and make them discoverable across the
              organization.
            </p>
            <Link
              to="/publish"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 font-medium text-sm rounded-lg hover:bg-indigo-50 transition-colors"
            >
              Start Publishing
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
