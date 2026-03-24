export function getCategoryGradient(category: string): string {
  const gradients: Record<string, string> = {
    'Artificial Intelligence': 'from-blue-600 to-violet-600',
    'Climate & Environment': 'from-emerald-500 to-teal-600',
    'Biomedical Research': 'from-rose-500 to-pink-600',
    'Cybersecurity': 'from-slate-600 to-cyan-600',
    'Economics & Policy': 'from-amber-500 to-orange-600',
    'Energy & Sustainability': 'from-lime-500 to-green-600',
    'Engineering': 'from-indigo-500 to-blue-600',
    'Data Science': 'from-purple-500 to-fuchsia-600',
  }
  return gradients[category] || 'from-gray-500 to-gray-600'
}

export function getStatusStyle(status: string): string {
  switch (status) {
    case 'published':
      return 'bg-emerald-100 text-emerald-700'
    case 'draft':
      return 'bg-amber-100 text-amber-700'
    case 'under-review':
      return 'bg-blue-100 text-blue-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'published':
      return 'Published'
    case 'draft':
      return 'Draft'
    case 'under-review':
      return 'Under Review'
    default:
      return status
  }
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const CATEGORIES = [
  'Artificial Intelligence',
  'Biomedical Research',
  'Climate & Environment',
  'Cybersecurity',
  'Data Science',
  'Economics & Policy',
  'Energy & Sustainability',
  'Engineering',
]
