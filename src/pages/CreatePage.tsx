import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Plus, X, FileText, CheckCircle, ArrowRight } from 'lucide-react'
import { store } from '../store/researchStore'
import { Author, Attachment } from '../types'
import { CATEGORIES } from '../utils'

export default function CreatePage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [abstract, setAbstract] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState<'draft' | 'published'>('draft')
  const [authors, setAuthors] = useState<Author[]>([
    { name: '', role: '', affiliation: '' },
  ])
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [submitted, setSubmitted] = useState(false)

  const addAuthor = () => {
    setAuthors([...authors, { name: '', role: '', affiliation: '' }])
  }

  const updateAuthor = (index: number, field: keyof Author, value: string) => {
    const updated = [...authors]
    updated[index] = { ...updated[index], [field]: value }
    setAuthors(updated)
  }

  const removeAuthor = (index: number) => {
    if (authors.length > 1) {
      setAuthors(authors.filter((_, i) => i !== index))
    }
  }

  const addTag = () => {
    const tag = tagInput.trim()
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag])
      setTagInput('')
    }
  }

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  const mockFileUpload = () => {
    const mockFiles: Attachment[] = [
      { name: 'Research Paper.pdf', type: 'pdf', size: '2.4 MB' },
      { name: 'Supplementary Data.xlsx', type: 'spreadsheet', size: '1.1 MB' },
      { name: 'Presentation.pptx', type: 'presentation', size: '5.3 MB' },
      { name: 'Raw Dataset.csv', type: 'dataset', size: '12.8 MB' },
    ]
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)]
    const suffix = attachments.length > 0 ? `_${attachments.length + 1}` : ''
    const parts = randomFile.name.split('.')
    setAttachments([
      ...attachments,
      { ...randomFile, name: `${parts[0]}${suffix}.${parts[1]}` },
    ])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const validAuthors = authors.filter((a) => a.name.trim())

    const article = store.create({
      title,
      abstract,
      category: category || 'Uncategorized',
      tags,
      status,
      featured: false,
      readTime: Math.max(5, Math.ceil(abstract.length / 200)),
      authors:
        validAuthors.length > 0
          ? validAuthors
          : [{ name: 'Anonymous', role: 'Researcher', affiliation: '' }],
      attachments,
      keyFindings: [],
    })

    setSubmitted(true)
    setTimeout(() => navigate(`/article/${article.id}?new=1`), 1500)
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Research Published!
        </h2>
        <p className="text-slate-500">
          Your research product has been submitted successfully. Redirecting...
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Publish Research
        </h1>
        <p className="text-slate-500">
          Share your research with the organization
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Details section */}
        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-5">
            Details
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Enter the title of your research"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="">Select a category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Status
                </label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === 'draft'}
                      onChange={() => setStatus('draft')}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-sm text-slate-700">Draft</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === 'published'}
                      onChange={() => setStatus('published')}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-sm text-slate-700">Published</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Abstract section */}
        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-5">
            Abstract
          </h2>
          <textarea
            value={abstract}
            onChange={(e) => setAbstract(e.target.value)}
            required
            rows={6}
            placeholder="Provide a comprehensive abstract of your research findings..."
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none leading-relaxed"
          />
          <p className="text-xs text-slate-400 mt-2">
            {abstract.length} characters
          </p>
        </section>

        {/* Authors section */}
        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-slate-900">Authors</h2>
            <button
              type="button"
              onClick={addAuthor}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Add Author
            </button>
          </div>

          <div className="space-y-3">
            {authors.map((author, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="grid grid-cols-3 gap-3 flex-1">
                  <input
                    type="text"
                    value={author.name}
                    onChange={(e) => updateAuthor(i, 'name', e.target.value)}
                    placeholder="Full name"
                    className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="text"
                    value={author.role}
                    onChange={(e) => updateAuthor(i, 'role', e.target.value)}
                    placeholder="Role"
                    className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="text"
                    value={author.affiliation}
                    onChange={(e) =>
                      updateAuthor(i, 'affiliation', e.target.value)
                    }
                    placeholder="Affiliation"
                    className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                {authors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeAuthor(i)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Tags section */}
        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-5">Tags</h2>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder="Add a tag and press Enter"
              className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={addTag}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-lg transition-colors"
            >
              Add
            </button>
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 text-sm rounded-lg"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => setTags(tags.filter((t) => t !== tag))}
                    className="text-indigo-400 hover:text-indigo-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Attachments section */}
        <section className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-5">
            Attachments
          </h2>

          <button
            type="button"
            onClick={mockFileUpload}
            className="w-full border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-indigo-300 hover:bg-indigo-50/50 transition-all cursor-pointer group"
          >
            <Upload className="w-8 h-8 text-slate-400 group-hover:text-indigo-500 mx-auto mb-3 transition-colors" />
            <p className="text-sm font-medium text-slate-700 group-hover:text-indigo-700 transition-colors">
              Click to upload files
            </p>
            <p className="text-xs text-slate-400 mt-1">
              PDF, XLSX, PPTX, Images up to 50MB
            </p>
          </button>

          {attachments.length > 0 && (
            <div className="mt-4 space-y-2">
              {attachments.map((file, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">
                        {file.name}
                      </p>
                      <p className="text-xs text-slate-400">{file.size}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setAttachments(attachments.filter((_, j) => j !== i))
                    }
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pb-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-xl transition-colors shadow-sm"
          >
            Publish Research
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  )
}
