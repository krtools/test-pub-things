export interface Author {
  name: string
  role: string
  affiliation: string
}

export interface Attachment {
  name: string
  type: 'pdf' | 'spreadsheet' | 'dataset' | 'presentation' | 'image' | 'other'
  size: string
}

export interface ResearchProduct {
  id: string
  title: string
  abstract: string
  authors: Author[]
  category: string
  tags: string[]
  status: 'published' | 'draft' | 'under-review'
  featured: boolean
  createdAt: string
  updatedAt: string
  readTime: number
  attachments: Attachment[]
  keyFindings: string[]
}

export interface SearchFilters {
  query: string
  category: string
  status: string
  sortBy: 'date' | 'title'
}
