import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 101, titulo: 'Apartamento 2 quartos - Moema', membro: 'Carlos Figueiredo', categoria: 'Imóveis', status: 'Ativo', destaque: true, data: '27/06/2026' },
  { id: 102, titulo: 'Honda Civic 2022 - 42.000 km', membro: 'Patrícia Nunes', categoria: 'Veículos', status: 'Pendente', destaque: false, data: '27/06/2026' },
  { id: 103, titulo: 'iPhone 15 Pro Max 256 GB', membro: 'Rodrigo Tavares', categoria: 'Eletrônicos', status: 'Ativo', destaque: true, data: '26/06/2026' },
  { id: 104, titulo: 'Designer Gráfico Freelancer', membro: 'Amanda Leal', categoria: 'Serviços', status: 'Ativo', destaque: false, data: '26/06/2026' },
  { id: 105, titulo: 'Vaga Analista de Dados Sr.', membro: 'Grupo Emprega Mais', categoria: 'Empregos', status: 'Recusado', destaque: false, data: '25/06/2026' },
  { id: 106, titulo: 'Casa 3 dormitórios - Alphaville', membro: 'Fernanda Rocha', categoria: 'Imóveis', status: 'Ativo', destaque: true, data: '25/06/2026' },
  { id: 107, titulo: 'Notebook Dell XPS 15 i9', membro: 'Bruno Castilho', categoria: 'Eletrônicos', status: 'Pendente', destaque: false, data: '24/06/2026' },
  { id: 108, titulo: 'Toyota Corolla 2021 - 58.000 km', membro: 'Sônia Meireles', categoria: 'Veículos', status: 'Ativo', destaque: false, data: '24/06/2026' },
  { id: 109, titulo: 'Aulas de Inglês Particulares', membro: 'Lucas Santarém', categoria: 'Serviços', status: 'Ativo', destaque: false, data: '23/06/2026' },
  { id: 110, titulo: 'Sala Comercial 45m² - Centro', membro: 'Imóveis BrasilSul', categoria: 'Imóveis', status: 'Expirado', destaque: false, data: '20/06/2026' },
]

const STATUSES = ['Ativo', 'Pendente', 'Recusado', 'Expirado']
const CATEGORIAS = ['Imóveis', 'Veículos', 'Eletrônicos', 'Serviços', 'Empregos']

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (status === 'Expirado') return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function AnunciosPage() {
  usePageTitle('Anúncios')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [selected, setSelected] = useState<number[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.titulo.toLowerCase().includes(search.toLowerCase()) && !r.membro.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        if (catFilter && r.categoria !== catFilter) return false
        return true
      }),
    [search, statusFilter, catFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map((r) => r.id)) }
  const toggleRow = (id: number) => setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Anúncios</h1>
          <p className="mt-1 text-sm text-muted">Gerencie todos os anúncios do diretório.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo anúncio
        </button>
      </div>

      <CardComponent
        title="Lista de anúncios"
        subtitle="Filtre por status, categoria ou busque por título/membro"
        icon="tag"
        toolbar={
          <div className="flex flex-wrap items-center gap-2">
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
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todas as categorias</option>
              {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} anúncios</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'anúncio' : 'anúncios'} selecionado{selected.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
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
                <th className="py-3 pr-4 font-medium">ID</th>
                <th className="py-3 pr-4 font-medium">Título</th>
                <th className="py-3 pr-4 font-medium">Membro</th>
                <th className="py-3 pr-4 font-medium">Categoria</th>
                <th className="py-3 pr-4 font-medium">Destaque</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">#{row.id}</td>
                  <td className="py-3 pr-4 font-medium text-heading max-w-[200px] truncate">{row.titulo}</td>
                  <td className="py-3 pr-4">{row.membro}</td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                      {row.categoria}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    {row.destaque ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-warning-50 px-2 py-0.5 text-xs font-medium text-warning-700 dark:bg-warning-500/15 dark:text-warning-500">
                        <IconBase name="star" size={10} /> Destaque
                      </span>
                    ) : (
                      <span className="text-xs text-muted">—</span>
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="eye" size={16} /></button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="edit" size={16} /></button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><IconBase name="trash" size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhum anúncio encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
