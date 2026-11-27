export interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Menu',
    items: [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
    ],
  },
  {
    title: 'Classificados',
    items: [
      { label: 'Anúncios', icon: 'tag', href: '/anuncios' },
      { label: 'Categorias', icon: 'grid', href: '/categorias' },
      { label: 'Membros', icon: 'users', href: '/membros' },
      { label: 'Avaliações', icon: 'star', href: '/avaliacoes' },
    ],
  },
  {
    title: 'Caixa de entrada',
    items: [
      { label: 'Mensagens', icon: 'mail', href: '/inbox', badge: '5' },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', icon: 'user', href: '/profile' },
      { label: 'Configurações', icon: 'settings', href: '/settings' },
    ],
  },
]
