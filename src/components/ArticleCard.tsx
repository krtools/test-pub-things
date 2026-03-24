import { Link } from 'react-router-dom'
import { Clock, User, Calendar, Paperclip } from 'lucide-react'
import { ResearchProduct } from '../types'
import {
  getCategoryGradient,
  getStatusStyle,
  getStatusLabel,
  formatDate,
} from '../utils'

export default function ArticleCard({ article }: { article: ResearchProduct }) {
  return (
    <Link to={`/article/${article.id}`} className="group block">
      <article className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 h-full flex flex-col">
        {/* Category gradient strip */}
        <div
          className={`h-1.5 bg-gradient-to-r ${getCategoryGradient(article.category)}`}
        />

        <div className="p-5 flex flex-col flex-1">
          {/* Category + Status */}
          <div className="flex items-center justify-between mb-3">
            <span
              className={`text-xs font-semibold uppercase tracking-wider bg-gradient-to-r ${getCategoryGradient(article.category)} bg-clip-text text-transparent`}
            >
              {article.category}
            </span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusStyle(article.status)}`}
            >
              {getStatusLabel(article.status)}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-base font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors leading-snug">
            {article.title}
          </h3>

          {/* Abstract */}
          <p className="text-sm text-slate-500 mb-4 line-clamp-3 leading-relaxed flex-1">
            {article.abstract}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {article.authors[0]?.name}
              {article.authors.length > 1 && ` +${article.authors.length - 1}`}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(article.createdAt)}
            </span>
          </div>

          {/* Bottom row */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
              {article.tags.length > 2 && (
                <span className="text-xs text-slate-400">
                  +{article.tags.length - 2}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              {article.attachments.length > 0 && (
                <span className="flex items-center gap-1">
                  <Paperclip className="w-3 h-3" />
                  {article.attachments.length}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {article.readTime}m
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
