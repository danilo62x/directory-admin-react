import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'M001', nome: 'Carlos Figueiredo', email: 'carlos.fig@email.com', plano: 'Pro', anuncios: 14, status: 'Ativo', cadastro: '03/01/2025' },
  { id: 'M002', nome: 'Patrícia Nunes', email: 'patricia.nunes@email.com', plano: 'Gratuito', anuncios: 2, status: 'Ativo', cadastro: '10/01/2025' },
  { id: 'M003', nome: 'Rodrigo Tavares', email: 'rodrigo.t@email.com', plano: 'Pro', anuncios: 8, status: 'Ativo', cadastro: '15/01/2025' },
  { id: 'M004', nome: 'Amanda Leal', email: 'amanda.leal@email.com', plano: 'Gratuito', anuncios: 3, status: 'Ativo', cadastro: '20/01/2025' },
  { id: 'M005', nome: 'Grupo Emprega Mais', email: 'contato@empregamais.com.br', plano: 'Enterprise', anuncios: 42, status: 'Suspenso', cadastro: '25/01/2025' },
  { id: 'M006', nome: 'Fernanda Rocha', email: 'fe.rocha@email.com', plano: 'Pro', anuncios: 11, status: 'Ativo', cadastro: '01/02/2025' },
  { id: 'M007', nome: 'Bruno Castilho', email: 'b.castilho@email.com', plano: 'Gratuito', anuncios: 1, status: 'Pendente', cadastro: '05/02/2025' },
  { id: 'M008', nome: 'Sônia Meireles', email: 'sonia.m@email.com', plano: 'Pro', anuncios: 5, status: 'Ativo', cadastro: '10/02/2025' },
  { id: 'M009', nome: 'Lucas Santarém', email: 'lucas.sant@email.com', plano: 'Gratuito', anuncios: 4, status: 'Ativo', cadastro: '14/02/2025' },
  { id: 'M010', nome: 'Imóveis BrasilSul', email: 'contato@brasilsul.imob', plano: 'Enterprise', anuncios: 87, status: 'Ativo', cadastro: '20/02/2025' },
  { id: 'M011', nome: 'Helena Fonseca', email: 'helena.f@email.com', plano: 'Gratuito', anuncios: 0, status: 'Inativo', cadastro: '01/03/2025' },
  { id: 'M012', nome: 'Marcelo Drummond', email: 'marcelo.d@email.com', plano: 'Pro', anuncios: 7, status: 'Ativo', cadastro: '10/03/2025' },
]

const STATUSES = ['Ativo', 'Pendente', 'Suspenso', 'Inativo']
const PLANOS = ['Gratuito', 'Pro', 'Enterprise']

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (status === 'Suspenso') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}

function planoClass(plano: string) {
  if (plano === 'Enterprise') return 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (plano === 'Pro') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}

export default function MembrosPage() {
  usePageTitle('Membros')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [planoFilter, setPlanoFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.email.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        if (planoFilter && r.plano !== planoFilter) return false
        return true
      }),
    [search, statusFilter, planoFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map((r) => r.id)) }
  const toggleRow = (id: string) => setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Membros</h1>
          <p className="mt-1 text-sm text-muted">Gerencie os membros cadastrados no diretório.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Convidar membro
        </button>
      </div>

      <CardComponent
        title="Lista de membros"
        subtitle="Filtre por plano, status ou busque por nome/email"
        icon="users"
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
              value={planoFilter}
              onChange={(e) => setPlanoFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos os planos</option>
              {PLANOS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos os status</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {ROWS.length} membros</span>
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
              {selected.length} {selected.length === 1 ? 'membro' : 'membros'} selecionado{selected.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Suspender</button>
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
                <th className="py-3 pr-4 font-medium">Membro</th>
                <th className="py-3 pr-4 font-medium">E-mail</th>
                <th className="py-3 pr-4 font-medium">Plano</th>
                <th className="py-3 pr-4 font-medium">Anúncios</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Cadastro</th>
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
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
                      </span>
                      <span className="font-medium text-heading">{row.nome}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.email}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${planoClass(row.plano)}`}>
                      {row.plano}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.anuncios}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.cadastro}</td>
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
                <tr><td colSpan={8} className="py-8 text-center text-sm text-muted">Nenhum membro encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
