import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
export default function Search() {
  const { products, addToCart } = useStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Все категории')
  const [sort, setSort] = useState('popular')
  const [submitted, setSubmitted] = useState(false)
  const categories = ['Все категории', ...new Set(products.map(p => p.category))]
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('ru')
    const rows = products.filter(p => (!q || `${p.name} ${p.brand} ${p.article}`.toLocaleLowerCase('ru').includes(q)) && (category === 'Все категории' || p.category === category))
    if (sort === 'price-up') rows.sort((a,b) => a.price-b.price)
    if (sort === 'price-down') rows.sort((a,b) => b.price-a.price)
    if (sort === 'name') rows.sort((a,b) => a.name.localeCompare(b.name, 'ru'))
    return rows
  }, [products, query, category, sort])
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true) }
  return <div className="content-stack">
    <section className="catalog-intro"><div><span className="eyebrow">КАТАЛОГ CRIMEA CARE</span><h2>Найдите всё необходимое</h2><p>Выбирайте товары для дома, ухода и повседневной заботы.</p></div><div className="catalog-total"><b>{products.length}</b><span>товаров в каталоге</span></div></section>
    <section className="panel search-panel"><form onSubmit={handleSubmit} className="search-form"><label className="search-field"><span>⌕</span><input value={query} onChange={e => { setQuery(e.target.value); setSubmitted(false) }} placeholder="Название, бренд или артикул товара" aria-label="Поиск товаров"/><button type="button" className="clear-search" onClick={() => setQuery('')} aria-label="Очистить поиск">×</button></label><button className="btn btn-primary" type="submit">Найти товары</button></form><div className="filter-row"><div className="filter-label">Категория:</div><div className="category-chips">{categories.map(c => <button key={c} className={`chip ${category === c ? 'selected' : ''}`} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="sort-control"><span>Сортировка</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="popular">По популярности</option><option value="price-up">Сначала дешевле</option><option value="price-down">Сначала дороже</option><option value="name">По названию</option></select></label></div></section>
    <div className="results-heading"><div><h3>Товары</h3><span>{filtered.length} позиций найдено</span></div><span className="results-note">Цены указаны в рублях</span></div>
    {filtered.length ? <div className="product-grid">{filtered.map((p, index) => <article className="product-card" key={p.id}><div className={`product-visual product-tone-${index % 4}`}><span className="product-category">{p.category}</span><div className="product-symbol">{['✿','◈','✧','❋'][index % 4]}</div><span className="product-brand">{p.brand}</span></div><div className="product-info"><span className="product-article">АРТИКУЛ {p.article}</span><h3>{p.name}</h3><p className="product-desc">{p.description}</p><div className="product-bottom"><div><strong>{p.price.toLocaleString('ru-RU')} ₽</strong><small>/{p.unit} · В наличии: {p.stock}</small></div><button className="add-button" onClick={() => addToCart(p.id)} aria-label={`Добавить ${p.name} в корзину`}>＋</button></div></div></article>)}</div> : <div className="empty-state"><span>⌕</span><h3>Ничего не найдено</h3><p>Попробуйте изменить запрос или выбрать другую категорию.</p><button className="btn btn-outline" onClick={() => { setQuery(''); setCategory('Все категории') }}>Сбросить фильтры</button></div>}
    <div className="page-footnote">Не нашли нужный товар? <Link to="/profile">Свяжитесь с нами</Link> — поможем подобрать аналог.</div>
  </div>
}
