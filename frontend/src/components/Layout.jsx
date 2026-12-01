import { NavLink, Link, useLocation } from 'react-router-dom'
import { useStore } from '../context/Store'
const links = [
  { to: '/', label: 'Обзор', icon: '⌂', end: true },
  { to: '/search', label: 'Каталог', icon: '▦' },
  { to: '/cart', label: 'Корзина', icon: '▣' },
  { to: '/orders', label: 'Мои заказы', icon: '▤' },
  { to: '/profile', label: 'Профиль', icon: '◉' },
  { to: '/referral', label: 'Бонусы', icon: '✳' },
]
export default function Layout({ children }) {
  const { cart, toast } = useStore()
  const location = useLocation()
  const titles = { '/': 'Обзор', '/search': 'Каталог товаров', '/cart': 'Корзина', '/orders': 'Мои заказы', '/profile': 'Личный кабинет', '/referral': 'Бонусная программа', '/admin': 'Управление магазином' }
  const title = location.pathname.startsWith('/orders/') ? 'Заказ' : titles[location.pathname] || 'Crimea Care'
  return <div className="app-shell">
    <aside className="sidebar">
      <Link to="/" className="brand"><span className="brand-mark">cc</span><span><b>crimea care</b><small>магазин заботы о доме</small></span></Link>
      <div className="side-caption">МЕНЮ</div>
      <nav className="side-nav">{links.map(link => <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><span className="nav-icon">{link.icon}</span>{link.label}{link.to === '/cart' && cart.length > 0 && <span className="nav-count">{cart.reduce((s, x) => s + x.qty, 0)}</span>}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-icon">♡</span><b>Нужна помощь?</b><p>Мы поможем с выбором и заказом</p><a href="tel:+79780000000">Связаться с нами ↗</a></div><NavLink to="/admin" className="nav-link admin-link"><span className="nav-icon">⚙</span>Панель администратора</NavLink></div>
      <div className="sidebar-footer">© 2026 Crimea Care</div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><div className="eyebrow">CRIMEA CARE / ЛИЧНЫЙ КАБИНЕТ</div><h1>{title}</h1></div><div className="top-actions"><span className="store-status"><i/> Магазин работает</span><Link to="/profile" className="avatar" aria-label="Открыть профиль">А</Link></div></header>
      <div className="page-content">{children}</div>
      <footer className="mobile-footer">Crimea Care · Забота в каждой покупке</footer>
    </main>
    {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
  </div>
}
