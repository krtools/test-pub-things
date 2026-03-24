import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Users, Sparkles } from 'lucide-react'
import { ResearchProduct } from '../types'
import { formatDate } from '../utils'

export default function FeaturedArticle({
  article,
}: {
  article: ResearchProduct
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-violet-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative px-8 py-12 md:px-12 md:py-16 lg:px-16 lg:py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300 bg-indigo-500/20 rounded-full border border-indigo-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Research
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight tracking-tight">
            {article.title}
          </h1>

          <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl line-clamp-3">
            {article.abstract}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400 mb-8">
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              {article.authors.map((a) => a.name).join(', ')}
            </span>
            <span className="hidden sm:inline text-slate-600">&middot;</span>
            <span>{formatDate(article.createdAt)}</span>
            <span className="hidden sm:inline text-slate-600">&middot;</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {article.readTime} min read
            </span>
          </div>

          <Link
            to={`/article/${article.id}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-indigo-600/25"
          >
            Read Full Paper
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
