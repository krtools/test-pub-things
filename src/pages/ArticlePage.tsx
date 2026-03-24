import { useParams, useSearchParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  FileText,
  Download,
  Tag,
  BookOpen,
  ChevronRight,
  Paperclip,
  CheckCircle,
} from 'lucide-react'
import { store, useArticles } from '../store/researchStore'
import {
  getCategoryGradient,
  getStatusStyle,
  getStatusLabel,
  formatDate,
} from '../utils'
import ArticleCard from '../components/ArticleCard'

const fileIcons: Record<string, string> = {
  pdf: '\ud83d\udcc4',
  spreadsheet: '\ud83d\udcca',
  dataset: '\ud83d\uddc3\ufe0f',
  presentation: '\ud83d\udcd1',
  image: '\ud83d\uddbc\ufe0f',
  other: '\ud83d\udcce',
}

export default function ArticlePage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const isNew = searchParams.get('new') === '1'
  const articles = useArticles()
  const article = store.getById(id!)

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Article Not Found
        </h2>
        <p className="text-slate-500 mb-6">
          The research product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          to="/"
          className="text-indigo-600 hover:text-indigo-700 font-medium"
        >
          Return Home
        </Link>
      </div>
    )
  }

  const relatedArticles = articles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* New article banner */}
      {isNew && (
        <div className="mb-6 flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-sm animate-fade-in">
          <CheckCircle className="w-4 h-4" />
          <span className="font-medium">Successfully published!</span> Your
          research product is now available.
        </div>
      )}

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-indigo-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/explore" className="hover:text-indigo-600 transition-colors">
          Explore
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/explore?category=${encodeURIComponent(article.category)}`}
          className="hover:text-indigo-600 transition-colors"
        >
          {article.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-medium truncate max-w-xs">
          {article.title}
        </span>
      </nav>

      {/* Article header */}
      <div
        className={`rounded-2xl bg-gradient-to-br ${getCategoryGradient(article.category)} p-8 md:p-12 mb-8`}
      >
        <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
          {article.category}
        </span>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight max-w-4xl">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/80">
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white/20 text-white">
            {getStatusLabel(article.status)}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {formatDate(article.createdAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {article.readTime} min read
          </span>
          <span className="flex items-center gap-1.5">
            <Paperclip className="w-4 h-4" />
            {article.attachments.length} attachment
            {article.attachments.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="flex gap-8">
        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Abstract */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Abstract
            </h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">
              {article.abstract}
            </p>
          </section>

          {/* Key Findings */}
          {article.keyFindings.length > 0 && (
            <section className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Key Findings
              </h2>
              <ul className="space-y-3">
                {article.keyFindings.map((finding, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-slate-600 leading-relaxed">
                      {finding}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tags */}
          <section className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Tag className="w-5 h-5 text-indigo-600" />
              Topics
            </h2>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/explore?q=${encodeURIComponent(tag)}`}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-sm rounded-lg transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block w-80 shrink-0 space-y-6">
          {/* Authors */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              Authors
            </h3>
            <div className="space-y-4">
              {article.authors.map((author, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-violet-400 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {author.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {author.name}
                    </p>
                    <p className="text-xs text-slate-500">{author.role}</p>
                    {author.affiliation && (
                      <p className="text-xs text-slate-400">
                        {author.affiliation}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Attachments */}
          {article.attachments.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                Attachments
              </h3>
              <div className="space-y-2">
                {article.attachments.map((file, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors text-left group"
                  >
                    <span className="text-lg">
                      {fileIcons[file.type] || '\ud83d\udcce'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700 group-hover:text-indigo-600 truncate transition-colors">
                        {file.name}
                      </p>
                      <p className="text-xs text-slate-400">{file.size}</p>
                    </div>
                    <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Meta info */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Details
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Status</dt>
                <dd>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(article.status)}`}
                  >
                    {getStatusLabel(article.status)}
                  </span>
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Published</dt>
                <dd className="text-slate-900">
                  {formatDate(article.createdAt)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Last Updated</dt>
                <dd className="text-slate-900">
                  {formatDate(article.updatedAt)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Read Time</dt>
                <dd className="text-slate-900">{article.readTime} min</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Category</dt>
                <dd className="text-slate-900">{article.category}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {/* Related Research */}
      {relatedArticles.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            Related Research
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
