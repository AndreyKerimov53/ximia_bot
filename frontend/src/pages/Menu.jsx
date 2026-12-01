import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
const shortcuts = [
  { to: '/search', icon: '⌕', title: 'Найти товары', text: 'Бытовая химия, косметика и товары для дома', tone: 'lavender', action: 'Перейти в каталог' },
  { to: '/orders', icon: '▤', title: 'История заказов', text: 'Статусы, состав и подробности покупок', tone: 'mint', action: 'Мои заказы' },
  { to: '/referral', icon: '✳', title: 'Бонусная программа', text: 'Приглашайте друзей и получайте бонусы', tone: 'peach', action: 'Узнать больше' },
]
export default function Menu() {
  const { profile, cart, orders, total } = useStore()
  const firstName = profile.name.trim().split(' ')[0] || 'Покупатель'
  return <div className="dashboard-page">
    <section className="welcome-banner"><div className="welcome-copy"><span className="banner-kicker">ВАШ МАГАЗИН УДОБНЫХ ПОКУПОК</span><h2>Здравствуйте, {firstName}!</h2><p>Всё необходимое для чистоты, уюта и заботы о близких — в одном месте.</p><Link to="/search" className="btn btn-light">Перейти к покупкам <span>→</span></Link></div><div className="banner-art" aria-hidden="true"><div className="art-circle circle-one"/><div className="art-circle circle-two"/><div className="art-bottle">✿</div><div className="art-leaf">✦</div></div></section>
    <section className="stats-grid"><div className="stat-card"><span className="stat-icon violet">▣</span><div><span className="stat-label">Товаров в корзине</span><strong>{cart.reduce((s, x) => s + x.qty, 0)}</strong><small>На сумму {total.toLocaleString('ru-RU')} ₽</small></div></div><div className="stat-card"><span className="stat-icon green">▤</span><div><span className="stat-label">Всего заказов</span><strong>{orders.length}</strong><small>Ваша история покупок</small></div></div><div className="stat-card"><span className="stat-icon amber">✳</span><div><span className="stat-label">Бонусный баланс</span><strong>450</strong><small>Можно использовать при покупке</small></div></div></section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">БЫСТРЫЙ ДОСТУП</span><h2>Что вас интересует?</h2></div><Link to="/search" className="text-link">Весь каталог <span>→</span></Link></div><div className="shortcut-grid">{shortcuts.map(item => <Link to={item.to} className="shortcut-card" key={item.to}><span className={`shortcut-icon ${item.tone}`}>{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><span className="shortcut-action">{item.action} <b>↗</b></span></Link>)}</div></section>
    <section className="bottom-promo"><div><span className="eyebrow">ПРОСТО И УДОБНО</span><h3>Покупки, которые экономят ваше время</h3><p>Соберите корзину онлайн, а мы поможем с остальным.</p></div><Link to="/cart" className="btn btn-primary">Открыть корзину <span>→</span></Link></section>
  </div>
}
