import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: 'AV001', membro: 'Juliana Borges', anuncio: 'Apartamento 2 quartos - Moema', nota: 5, comentario: 'Excelente anúncio, informações claras e vendedor muito atencioso!', status: 'Aprovada', data: '27/06/2026' },
  { id: 'AV002', membro: 'Thiago Mendonça', anuncio: 'Honda Civic 2022 - 42.000 km', nota: 4, comentario: 'Carro em ótimo estado, preço justo. Recomendo.', status: 'Aprovada', data: '26/06/2026' },
  { id: 'AV003', membro: 'Renata Vieira', anuncio: 'iPhone 15 Pro Max 256 GB', nota: 2, comentario: 'Produto diferente do descrito. Não recomendo.', status: 'Pendente', data: '26/06/2026' },
  { id: 'AV004', membro: 'Gabriel Moura', anuncio: 'Designer Gráfico Freelancer', nota: 5, comentario: 'Profissional muito competente, entregou no prazo.', status: 'Aprovada', data: '25/06/2026' },
  { id: 'AV005', membro: 'Isabela Castro', anuncio: 'Casa 3 dormitórios - Alphaville', nota: 3, comentario: 'Imóvel ok, mas a localização não era exatamente o anunciado.', status: 'Aprovada', data: '25/06/2026' },
  { id: 'AV006', membro: 'Diego Martins', anuncio: 'Notebook Dell XPS 15 i9', nota: 1, comentario: 'Produto com defeito. Vendedor não respondeu após a venda.', status: 'Recusada', data: '24/06/2026' },
  { id: 'AV007', membro: 'Priscila Araújo', anuncio: 'Toyota Corolla 2021 - 58.000 km', nota: 5, comentario: 'Negócio muito transparente, carro impecável.', status: 'Aprovada', data: '24/06/2026' },
  { id: 'AV008', membro: 'Felipe Andrade', anuncio: 'Aulas de Inglês Particulares', nota: 4, comentario: 'Professor didático e pontual. Ótima experiência.', status: 'Aprovada', data: '23/06/2026' },
  { id: 'AV009', membro: 'Natália Cunha', anuncio: 'Apartamento 2 quartos - Moema', nota: 5, comentario: 'Atendimento impecável e negociação rápida.', status: 'Pendente', data: '23/06/2026' },
  { id: 'AV010', membro: 'Cleber Ramos', anuncio: 'Sala Comercial 45m² - Centro', nota: 2, comentario: 'Valor acima do mercado para a metragem oferecida.', status: 'Aprovada', data: '22/06/2026' },
]

const STATUSES = ['Aprovada', 'Pendente', 'Recusada']

function statusClass(status: string) {
  if (status === 'Aprovada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

function Stars({ nota }: { nota: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <IconBase
          key={i}
          name="star"
          size={14}
          strokeWidth={1.5}
          className={i <= nota ? 'text-warning-400' : 'text-gray-300 dark:text-gray-600'}
        />
      ))}
    </div>
  )
}

export default function AvaliacoesPage() {
  usePageTitle('Avaliações')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [notaFilter, setNotaFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.membro.toLowerCase().includes(search.toLowerCase()) && !r.anuncio.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        if (notaFilter && r.nota !== parseInt(notaFilter)) return false
        return true
      }),
    [search, statusFilter, notaFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))
  const toggleAll = () => { if (allSelected) setSelected([]); else setSelected(filtered.map((r) => r.id)) }
  const toggleRow = (id: string) => setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id])

  const avgNota = (ROWS.reduce((acc, r) => acc + r.nota, 0) / ROWS.length).toFixed(1)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Avaliações</h1>
          <p className="mt-1 text-sm text-muted">
            Modere as avaliações dos anúncios. Nota média geral:{' '}
            <span className="font-semibold text-warning-500">{avgNota} / 5</span>
          </p>
        </div>
      </div>

      <CardComponent
        title="Lista de avaliações"
        subtitle="Filtre por nota, status ou busque por membro/anúncio"
        icon="star"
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
              value={notaFilter}
              onChange={(e) => setNotaFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todas as notas</option>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} estrela{n !== 1 ? 's' : ''}</option>)}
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
            <span>Mostrando {filtered.length} de {ROWS.length} avaliações</span>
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
              {selected.length} {selected.length === 1 ? 'avaliação' : 'avaliações'} selecionada{selected.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-success-300 bg-white px-2.5 py-1 text-xs font-medium text-success-700 hover:bg-success-50 dark:border-success-500/40 dark:bg-transparent dark:text-success-400 dark:hover:bg-success-500/10">Aprovar</button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Recusar</button>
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
                <th className="py-3 pr-4 font-medium">Anúncio</th>
                <th className="py-3 pr-4 font-medium">Nota</th>
                <th className="py-3 pr-4 font-medium">Comentário</th>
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
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.membro.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
                      </span>
                      <span className="font-medium text-heading whitespace-nowrap">{row.membro}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 max-w-[160px]">
                    <span className="block truncate text-muted">{row.anuncio}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <Stars nota={row.nota} />
                  </td>
                  <td className="py-3 pr-4 max-w-[200px]">
                    <span className="block truncate text-xs text-muted">{row.comentario}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted whitespace-nowrap">{row.data}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="eye" size={16} /></button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><IconBase name="trash" size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="py-8 text-center text-sm text-muted">Nenhuma avaliação encontrada.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
