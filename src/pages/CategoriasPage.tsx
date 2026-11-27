import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 1, nome: 'Imóveis', slug: 'imoveis', anuncios: 4820, membros: 1230, status: 'Ativa', criada: '10/01/2025' },
  { id: 2, nome: 'Veículos', slug: 'veiculos', anuncios: 3410, membros: 980, status: 'Ativa', criada: '10/01/2025' },
  { id: 3, nome: 'Eletrônicos', slug: 'eletronicos', anuncios: 2890, membros: 740, status: 'Ativa', criada: '15/01/2025' },
  { id: 4, nome: 'Empregos', slug: 'empregos', anuncios: 1670, membros: 560, status: 'Ativa', criada: '15/01/2025' },
  { id: 5, nome: 'Serviços', slug: 'servicos', anuncios: 1190, membros: 430, status: 'Ativa', criada: '20/01/2025' },
  { id: 6, nome: 'Móveis & Decoração', slug: 'moveis-decoracao', anuncios: 870, membros: 310, status: 'Ativa', criada: '20/01/2025' },
  { id: 7, nome: 'Moda & Beleza', slug: 'moda-beleza', anuncios: 640, membros: 290, status: 'Ativa', criada: '25/01/2025' },
  { id: 8, nome: 'Esportes & Lazer', slug: 'esportes-lazer', anuncios: 510, membros: 220, status: 'Ativa', criada: '01/02/2025' },
  { id: 9, nome: 'Animais de Estimação', slug: 'animais', anuncios: 380, membros: 190, status: 'Ativa', criada: '05/02/2025' },
  { id: 10, nome: 'Cursos & Educação', slug: 'cursos-educacao', anuncios: 290, membros: 145, status: 'Inativa', criada: '10/02/2025' },
  { id: 11, nome: 'Ferramentas & Jardim', slug: 'ferramentas-jardim', anuncios: 210, membros: 98, status: 'Inativa', criada: '15/02/2025' },
  { id: 12, nome: 'Turismo & Viagens', slug: 'turismo-viagens', anuncios: 155, membros: 67, status: 'Ativa', criada: '20/02/2025' },
]

function statusClass(status: string) {
  if (status === 'Ativa') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}

export default function CategoriasPage() {
  usePageTitle('Categorias')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<number[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.slug.includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, statusFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map((r) => r.id)) }
  const toggleRow = (id: number) => setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Categorias</h1>
          <p className="mt-1 text-sm text-muted">Gerencie as categorias do diretório.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Nova categoria
        </button>
      </div>

      <CardComponent
        title="Lista de categorias"
        subtitle="Filtre por status ou busque por nome/slug"
        icon="grid"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos os status</option>
              <option value="Ativa">Ativa</option>
              <option value="Inativa">Inativa</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} categorias</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'categoria' : 'categorias'} selecionada{selected.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-12 py-3">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th className="py-3 pr-4 font-medium">Nome</th>
                <th className="py-3 pr-4 font-medium">Slug</th>
                <th className="py-3 pr-4 font-medium">Anúncios</th>
                <th className="py-3 pr-4 font-medium">Membros</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Criada em</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-xs font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.charAt(0)}
                      </span>
                      <span className="font-medium text-heading">{row.nome}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.slug}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.anuncios.toLocaleString('pt-BR')}</td>
                  <td className="py-3 pr-4">{row.membros.toLocaleString('pt-BR')}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.criada}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="edit" size={16} /></button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><IconBase name="trash" size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="py-8 text-center text-sm text-muted">Nenhuma categoria encontrada.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
