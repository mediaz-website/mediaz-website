import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import { PORTFOLIO_CATEGORIES } from '../lib/portfolio'

type Item = {
  id: string
  created_at: string
  title: string
  category: string
  media_type: 'video' | 'image'
  media_url: string
  thumbnail_url: string | null
  storage_path: string | null
  is_published: boolean
  sort_order: number
}

const emptyForm = {
  title: '',
  category: 'Hospitality',
  media_url: '',
  thumbnail_url: '',
  is_published: true,
  sort_order: '0',
}

const inputClass =
  'w-full rounded-lg border border-white/10 bg-[#171512] px-4 py-3 text-sm text-white outline-none focus:border-[#c5a46d]'
const labelClass = 'mb-2 block text-xs font-semibold uppercase tracking-widest text-white/50'

export default function AdminPortfolioPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [storagePath, setStoragePath] = useState<string | null>(null)

  async function loadItems() {
    setLoading(true)
    setError('')
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      if (!sessionData.session?.user) {
        navigate('/admin/login', { replace: true })
        return
      }
      const { data, error: loadError } = await supabase
        .from('portfolio_items')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false })
      if (loadError) throw loadError
      setItems((data ?? []) as Item[])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load portfolio items.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadItems() }, [])

  function openNew() {
    setEditingId(null)
    setForm(emptyForm)
    setStoragePath(null)
    setMessage('')
    setError('')
    setModalOpen(true)
  }

  function openEdit(item: Item) {
    setEditingId(item.id)
    setForm({
      title: item.title,
      category: item.category,
      media_url: item.media_url,
      thumbnail_url: item.thumbnail_url ?? '',
      is_published: item.is_published,
      sort_order: String(item.sort_order ?? 0),
    })
    setStoragePath(item.storage_path)
    setMessage('')
    setError('')
    setModalOpen(true)
  }

  async function uploadFile(file: File, kind: 'media' | 'thumbnail') {
    setUploading(kind)
    setError('')
    try {
      const isVideo = file.type.startsWith('video/')
      const isImage = file.type.startsWith('image/')
      if (kind === 'media' && !isVideo && !isImage) throw new Error('Please choose a video or image file.')
      if (kind === 'thumbnail' && !isImage) throw new Error('Thumbnail must be an image.')
      if (file.size > 200 * 1024 * 1024) throw new Error('File is larger than 200 MB. Please compress it or paste a YouTube/Vimeo link instead.')

      const ext = file.name.split('.').pop()?.toLowerCase() || 'bin'
      const path = `${kind === 'media' ? 'videos' : 'thumbnails'}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('portfolio-media')
        .upload(path, file, { contentType: file.type, upsert: false })
      if (uploadError) throw uploadError

      const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path)
      if (kind === 'media') {
        setForm((f) => ({ ...f, media_url: data.publicUrl }))
        setStoragePath(path)
      } else {
        setForm((f) => ({ ...f, thumbnail_url: data.publicUrl }))
      }
      setMessage('Upload complete. Now save the item.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.')
    } finally {
      setUploading('')
    }
  }

  function detectMediaType(url: string): 'video' | 'image' {
    if (/\.(jpe?g|png|webp|avif)(\?|$)/i.test(url)) return 'image'
    return 'video'
  }

  async function saveItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')
    try {
      if (!form.title.trim()) throw new Error('Please enter a title.')
      if (!form.media_url.trim()) throw new Error('Upload a video/photo or paste a video link first.')
      const payload = {
        title: form.title.trim(),
        category: form.category,
        media_type: detectMediaType(form.media_url.trim()),
        media_url: form.media_url.trim(),
        thumbnail_url: form.thumbnail_url.trim() || null,
        storage_path: storagePath,
        is_published: form.is_published,
        sort_order: Number(form.sort_order) || 0,
        updated_at: new Date().toISOString(),
      }
      if (editingId) {
        const { error: updateError } = await supabase.from('portfolio_items').update(payload).eq('id', editingId)
        if (updateError) throw updateError
      } else {
        const { error: insertError } = await supabase.from('portfolio_items').insert(payload)
        if (insertError) throw insertError
      }
      setModalOpen(false)
      setMessage(editingId ? 'Portfolio item updated.' : 'Portfolio item added. It is now on the website portfolio.')
      await loadItems()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save.')
    } finally {
      setSaving(false)
    }
  }

  async function deleteItem(item: Item) {
    if (!window.confirm(`Delete "${item.title}" from the portfolio?`)) return
    setError('')
    setMessage('')
    const { error: deleteError } = await supabase.from('portfolio_items').delete().eq('id', item.id)
    if (deleteError) { setError(deleteError.message); return }
    if (item.storage_path) {
      await supabase.storage.from('portfolio-media').remove([item.storage_path])
    }
    setItems((current) => current.filter((i) => i.id !== item.id))
    setMessage('Portfolio item deleted.')
  }

  async function togglePublished(item: Item) {
    const { error: updateError } = await supabase
      .from('portfolio_items')
      .update({ is_published: !item.is_published, updated_at: new Date().toISOString() })
      .eq('id', item.id)
    if (updateError) { setError(updateError.message); return }
    setItems((current) => current.map((i) => (i.id === item.id ? { ...i, is_published: !i.is_published } : i)))
  }

  async function move(item: Item, direction: -1 | 1) {
    const sameCategory = items.filter((i) => i.category === item.category)
    const index = sameCategory.findIndex((i) => i.id === item.id)
    const swapWith = sameCategory[index + direction]
    if (!swapWith) return
    const aOrder = item.sort_order
    const bOrder = swapWith.sort_order === aOrder ? aOrder + direction : swapWith.sort_order
    const { error: e1 } = await supabase.from('portfolio_items').update({ sort_order: bOrder }).eq('id', item.id)
    const { error: e2 } = await supabase.from('portfolio_items').update({ sort_order: aOrder }).eq('id', swapWith.id)
    if (e1 || e2) { setError((e1 || e2)?.message ?? 'Reorder failed.'); return }
    await loadItems()
  }

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim()
    return items.filter((item) =>
      (categoryFilter === 'All Categories' || item.category === categoryFilter) &&
      `${item.title} ${item.category}`.toLowerCase().includes(term),
    )
  }, [items, search, categoryFilter])

  return (
    <main className="min-h-screen bg-[#171512] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#c5a46d]">Mediazz Hub Admin</p>
            <h1 className="font-serif text-3xl sm:text-4xl">Portfolio Videos & Photos</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/50">
              Upload a video or photo, choose its category, save — it appears on the website Portfolio page under that category.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => navigate('/admin')} className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-white/70 hover:bg-white/5">
              Back to Dashboard
            </button>
            <button onClick={loadItems} disabled={loading} className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm hover:bg-white/5 disabled:opacity-50">
              <RefreshCw size={16} /> Refresh
            </button>
            <button onClick={openNew} className="flex items-center gap-2 rounded-lg bg-[#c5a46d] px-4 py-2.5 text-sm font-bold text-[#171512] hover:bg-[#e0bd7e]">
              <Plus size={17} /> Add Video / Photo
            </button>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: 'Total Items', value: items.length },
            { label: 'Published', value: items.filter((i) => i.is_published).length },
            { label: 'Categories With Work', value: new Set(items.map((i) => i.category)).size },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-white/10 bg-[#211e19] p-4">
              <p className="text-xs text-white/45">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        {error && <div className="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">{error}</div>}
        {message && <div className="mb-5 rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-300">{message}</div>}

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title or category..."
              className="w-full rounded-lg border border-white/10 bg-[#211e19] py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-[#c5a46d]" />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#211e19] px-4 py-3 text-sm text-white outline-none focus:border-[#c5a46d]">
            <option>All Categories</option>
            {PORTFOLIO_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#211e19]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <h2 className="font-semibold">Portfolio Items</h2>
            <span className="text-xs text-white/40">{filtered.length} items</span>
          </div>
          {loading ? (
            <div className="p-12 text-center text-sm text-white/50">Loading portfolio...</div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center px-5 py-14 text-center">
              <Video size={36} className="mb-4 text-[#c5a46d]" />
              <p className="font-semibold">No portfolio items yet</p>
              <p className="mt-2 text-sm text-white/40">Click Add Video / Photo to upload your first work.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {filtered.map((item) => (
                <div key={item.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                  <span className="grid h-16 w-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#171512]">
                    {item.thumbnail_url || item.media_type === 'image' ? (
                      <img src={item.thumbnail_url ?? item.media_url} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <Video size={22} className="text-[#c5a46d]" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{item.title}</span>
                    <span className="mt-1 block text-xs uppercase tracking-widest text-white/40">
                      {item.category} · {item.media_type} · order {item.sort_order} · {item.is_published ? 'Published' : 'Hidden'}
                    </span>
                  </span>
                  <span className="flex items-center gap-1">
                    <button onClick={() => move(item, -1)} aria-label="Move up" className="rounded-lg border border-white/10 p-2 text-white/60 hover:bg-white/5"><ArrowUp size={15} /></button>
                    <button onClick={() => move(item, 1)} aria-label="Move down" className="rounded-lg border border-white/10 p-2 text-white/60 hover:bg-white/5"><ArrowDown size={15} /></button>
                    <button onClick={() => togglePublished(item)} aria-label={item.is_published ? 'Hide from website' : 'Show on website'} className="rounded-lg border border-white/10 p-2 text-white/60 hover:bg-white/5">
                      {item.is_published ? <Eye size={15} /> : <EyeOff size={15} />}
                    </button>
                    <button onClick={() => openEdit(item)} aria-label="Edit" className="rounded-lg border border-white/10 p-2 text-white/60 hover:bg-white/5"><Pencil size={15} /></button>
                    <button onClick={() => deleteItem(item)} aria-label="Delete" className="rounded-lg border border-red-500/20 p-2 text-red-300 hover:bg-red-500/10"><Trash2 size={15} /></button>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4">
          <form onSubmit={saveItem} className="my-8 w-full max-w-2xl rounded-2xl border border-white/10 bg-[#211e19] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl">{editingId ? 'Edit Portfolio Item' : 'Add Video / Photo'}</h2>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Close" className="rounded-lg border border-white/10 p-2 text-white/60 hover:bg-white/5">
                <X size={17} />
              </button>
            </div>

            <div className="grid gap-5">
              <div>
                <label className={labelClass} htmlFor="pf-title">Title</label>
                <input id="pf-title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Cafe Launch Film" className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="pf-category">Category</label>
                <select id="pf-category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass}>
                  {PORTFOLIO_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <span className={labelClass}>Upload Video or Photo (max 200 MB)</span>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 px-4 py-6 text-sm text-white/70 hover:border-[#c5a46d]">
                  <Upload size={18} />
                  {uploading === 'media' ? 'Uploading... please wait' : 'Choose video / photo file'}
                  <input type="file" accept="video/mp4,video/webm,video/quicktime,image/*" className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadFile(f, 'media') }} />
                </label>
              </div>
              <div>
                <label className={labelClass} htmlFor="pf-url">Or paste video link (YouTube / Vimeo / direct)</label>
                <input id="pf-url" value={form.media_url} onChange={(e) => { setForm({ ...form, media_url: e.target.value }); setStoragePath(null) }}
                  placeholder="https://youtube.com/watch?v=..." className={inputClass} />
              </div>
              <div>
                <span className={labelClass}>Thumbnail Image (optional)</span>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 px-4 py-4 text-sm text-white/70 hover:border-[#c5a46d]">
                  <Upload size={16} />
                  {uploading === 'thumbnail' ? 'Uploading...' : 'Choose thumbnail image'}
                  <input type="file" accept="image/*" className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadFile(f, 'thumbnail') }} />
                </label>
                {form.thumbnail_url && <img src={form.thumbnail_url} alt="Thumbnail preview" className="mt-3 h-24 rounded-lg object-cover" />}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} htmlFor="pf-order">Order (small first)</label>
                  <input id="pf-order" type="number" value={form.sort_order}
                    onChange={(e) => setForm({ ...form, sort_order: e.target.value })} className={inputClass} />
                </div>
                <label className="flex items-end gap-3 pb-3 text-sm text-white/80">
                  <input type="checkbox" checked={form.is_published}
                    onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="size-4 accent-[#c5a46d]" />
                  Show on website
                </label>
              </div>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-white/10 px-5 py-2.5 text-sm text-white/70 hover:bg-white/5">
                Cancel
              </button>
              <button type="submit" disabled={saving || uploading !== ''}
                className="rounded-lg bg-[#c5a46d] px-5 py-2.5 text-sm font-bold text-[#171512] hover:bg-[#e0bd7e] disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Item'}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}
