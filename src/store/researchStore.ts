import { useSyncExternalStore } from 'react'
import { ResearchProduct, SearchFilters } from '../types'
import { mockArticles } from '../data/mockData'

let articles: ResearchProduct[] = [...mockArticles]
const listeners = new Set<() => void>()

function emitChange() {
  listeners.forEach((listener) => listener())
}

export const store = {
  getSnapshot() {
    return articles
  },

  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },

  getById(id: string) {
    return articles.find((a) => a.id === id)
  },

  getFeatured() {
    return articles.filter((a) => a.featured && a.status === 'published')
  },

  getCategories() {
    const counts = new Map<string, number>()
    articles.forEach((a) => {
      counts.set(a.category, (counts.get(a.category) || 0) + 1)
    })
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1])
  },

  getAllTags() {
    const counts = new Map<string, number>()
    articles.forEach((a) => {
      a.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1)
      })
    })
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1])
  },

  search(filters: SearchFilters) {
    let results = [...articles]

    if (filters.query) {
      const q = filters.query.toLowerCase()
      results = results.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.abstract.toLowerCase().includes(q) ||
          a.authors.some((auth) => auth.name.toLowerCase().includes(q)) ||
          a.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    }

    if (filters.category) {
      results = results.filter((a) => a.category === filters.category)
    }

    if (filters.status) {
      results = results.filter((a) => a.status === filters.status)
    }

    if (filters.sortBy === 'title') {
      results.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      results.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    }

    return results
  },

  create(data: Omit<ResearchProduct, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString().split('T')[0]
    const article: ResearchProduct = {
      ...data,
      id: String(Date.now()),
      createdAt: now,
      updatedAt: now,
    }
    articles = [article, ...articles]
    emitChange()
    return article
  },
}

export function useArticles() {
  return useSyncExternalStore(store.subscribe, store.getSnapshot)
}
