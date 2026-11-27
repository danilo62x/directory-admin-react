import { usePageTitle } from '@/hooks/usePageTitle'
import StatsCard from '@/components/ui/StatsCard'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const NOVOS_ANUNCIOS = [
  { label: 'Jan', value: 55, total: '1.240' },
  { label: 'Fev', value: 70, total: '1.580' },
  { label: 'Mar', value: 42, total: '950' },
  { label: 'Abr', value: 85, total: '1.920' },
  { label: 'Mai', value: 90, total: '2.030' },
  { label: 'Jun', value: 68, total: '1.530' },
]

const TOP_CATEGORIAS = [
  { label: 'Imóveis', anuncios: '4.820', delta: '+12,3%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Veículos', anuncios: '3.410', delta: '+7,8%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Eletrônicos', anuncios: '2.890', delta: '+18,5%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Empregos', anuncios: '1.670', delta: '-2,1%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Serviços', anuncios: '1.190', delta: '+5,4%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const ANUNCIOS_RECENTES = [
  { id: 101, titulo: 'Apartamento 2 quartos - Moema', membro: 'Carlos Figueiredo', categoria: 'Imóveis', status: 'Ativo', data: 'Hoje, 10:14' },
  { id: 102, titulo: 'Honda Civic 2022 - 42.000 km', membro: 'Patrícia Nunes', categoria: 'Veículos', status: 'Pendente', data: 'Hoje, 09:05' },
  { id: 103, titulo: 'iPhone 15 Pro Max 256 GB', membro: 'Rodrigo Tavares', categoria: 'Eletrônicos', status: 'Ativo', data: 'Ontem, 22:37' },
  { id: 104, titulo: 'Designer Gráfico Freelancer', membro: 'Amanda Leal', categoria: 'Serviços', status: 'Ativo', data: 'Ontem, 17:50' },
  { id: 105, titulo: 'Vaga Analista de Dados Sr.', membro: 'Grupo Emprega Mais', categoria: 'Empregos', status: 'Recusado', data: '25 jun' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function DashboardPage() {
  usePageTitle('Dashboard')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Visão geral do diretório nos últimos 30 dias.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <IconBase name="plus" size={16} /> Novo anúncio
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Anúncios ativos" value="2.841" icon="tag" accent="brand" trend="up" trendValue="14,3%" />
        <StatsCard title="Membros cadastrados" value="18.720" icon="users" accent="success" trend="up" trendValue="7,6%" />
        <StatsCard title="Avaliações recebidas" value="9.403" icon="star" accent="warning" trend="up" trendValue="22,1%" />
        <StatsCard title="Categorias" value="148" icon="grid" accent="info" trend="up" trendValue="3,2%" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <CardComponent title="Novos anúncios por mês" subtitle="Publicações nos últimos 6 meses" icon="chart" className="xl:col-span-2">
          <div className="space-y-4">
            {NOVOS_ANUNCIOS.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-12 text-xs font-medium text-muted">{row.label}</span>
                <div className="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-brand-500 transition-all" style={{ width: `${row.value}%` }} />
                </div>
                <span className="w-20 text-right text-sm font-medium text-heading">{row.total}</span>
              </div>
            ))}
          </div>
        </CardComponent>

        <CardComponent title="Top categorias" subtitle="Anúncios por segmento" icon="globe">
          <ul className="space-y-4">
            {TOP_CATEGORIAS.map((cat) => (
              <li key={cat.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${cat.bg}`}>
                    {cat.label.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-heading">{cat.label}</p>
                    <p className="text-xs text-muted">{cat.anuncios} anúncios</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${cat.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'}`}>
                  {cat.delta}
                </span>
              </li>
            ))}
          </ul>
        </CardComponent>
      </div>

      <CardComponent title="Anúncios recentes" subtitle="Últimas publicações cadastradas" icon="tag">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Anúncio</th>
                <th className="py-3 pr-4 font-medium">Membro</th>
                <th className="py-3 pr-4 font-medium">Categoria</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {ANUNCIOS_RECENTES.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        #{row.id}
                      </span>
                      <span className="font-medium text-heading">{row.titulo}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.membro}</td>
                  <td className="py-3 pr-4">{row.categoria}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
