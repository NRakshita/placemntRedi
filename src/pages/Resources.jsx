import { useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { RESOURCE_CATEGORIES } from '../data/resourceBank'
import { ExternalLink, Search } from 'lucide-react'

export default function Resources() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return RESOURCE_CATEGORIES
    return RESOURCE_CATEGORIES
      .map((cat) => {
        const items = (cat.items || []).filter((i) =>
          `${i.title} ${i.url}`.toLowerCase().includes(q)
        )
        return { ...cat, items }
      })
      .filter((c) => c.items.length > 0)
  }, [query])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Resources</h1>
          <p className="text-gray-600 mt-1">Curated links for quick learning and revision.</p>
        </div>
        <div className="w-full max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search resources (e.g., React, DBMS, DSA)"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-gray-600">
            No resources found for “{query}”.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((cat) => (
            <Card key={cat.id}>
              <CardHeader className="pb-2">
                <CardTitle>{cat.title}</CardTitle>
                <CardDescription>{cat.items.length} links</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item.url}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:underline text-sm font-medium"
                      >
                        {item.title}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <div className="text-xs text-gray-500 break-all">{item.url}</div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
