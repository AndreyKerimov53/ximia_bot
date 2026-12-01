import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const StoreContext = createContext(null)
const initialProducts = [
  { id: 1, article: '1001', name: 'Fairy Средство для мытья посуды, Лимон', category: 'Для кухни', brand: 'Fairy', price: 249, unit: 'шт', stock: 24, description: 'Эффективно удаляет жир и бережно относится к коже рук.' },
  { id: 2, article: '1002', name: 'Domestos Универсальное чистящее средство', category: 'Для ванной', brand: 'Domestos', price: 319, unit: 'шт', stock: 18, description: 'Средство для очистки и дезинфекции поверхностей.' },
  { id: 3, article: '1003', name: 'Ariel Гель для стирки Color', category: 'Для стирки', brand: 'Ariel', price: 899, unit: 'шт', stock: 12, description: 'Гель для стирки цветных тканей.' },
  { id: 4, article: '1004', name: 'Lenor Кондиционер для белья', category: 'Для стирки', brand: 'Lenor', price: 429, unit: 'шт', stock: 31, description: 'Придаёт белью мягкость и приятный аромат.' },
  { id: 5, article: '1005', name: 'Pantene Шампунь укрепление и блеск', category: 'Уход', brand: 'Pantene', price: 389, unit: 'шт', stock: 16, description: 'Шампунь для ежедневного ухода за волосами.' },
  { id: 6, article: '1006', name: 'Pampers Подгузники Premium Care', category: 'Для детей', brand: 'Pampers', price: 1299, unit: 'упак.', stock: 9, description: 'Мягкие подгузники с защитой от протеканий.' },
  { id: 7, article: '1007', name: 'Mr. Proper Средство для пола', category: 'Для дома', brand: 'Mr. Proper', price: 279, unit: 'шт', stock: 20, description: 'Для регулярной уборки различных поверхностей.' },
  { id: 8, article: '1008', name: 'Oral-B Зубная щётка мягкая', category: 'Гигиена', brand: 'Oral-B', price: 159, unit: 'шт', stock: 42, description: 'Щётка для бережного ежедневного ухода.' },
]
const defaults = {
  cart: [{ productId: 1, qty: 2 }, { productId: 2, qty: 1 }],
  profile: { name: 'Андрей', phone: '+7 (978) 000-00-00', email: 'andrey@example.com', address: 'Симферополь, ул. Киевская, 10' },
  orders: [
    { id: 'CC-1048', date: '2026-11-28', total: 817, status: 'В доставке', items: [{ productId: 1, qty: 2 }, { productId: 2, qty: 1 }] },
    { id: 'CC-1032', date: '2026-11-20', total: 1200, status: 'Доставлен', items: [{ productId: 3, qty: 1 }, { productId: 4, qty: 1 }] },
    { id: 'CC-1019', date: '2026-11-12', total: 568, status: 'Доставлен', items: [{ productId: 5, qty: 1 }, { productId: 7, qty: 1 }] },
  ],
}
function read(key, fallback) {
  try { const value = localStorage.getItem(`crimea-care-${key}`); return value ? JSON.parse(value) : fallback }
  catch { return fallback }
}
export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read('cart', defaults.cart))
  const [profile, setProfile] = useState(() => read('profile', defaults.profile))
  const [orders, setOrders] = useState(() => read('orders', defaults.orders))
  const [toast, setToast] = useState('')
  useEffect(() => { localStorage.setItem('crimea-care-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('crimea-care-profile', JSON.stringify(profile)) }, [profile])
  useEffect(() => { localStorage.setItem('crimea-care-orders', JSON.stringify(orders)) }, [orders])
  useEffect(() => { if (!toast) return undefined; const timer = setTimeout(() => setToast(''), 2800); return () => clearTimeout(timer) }, [toast])
  const products = initialProducts
  const addToCart = (productId, qty = 1) => { setCart(current => { const found = current.find(x => x.productId === productId); return found ? current.map(x => x.productId === productId ? { ...x, qty: x.qty + qty } : x) : [...current, { productId, qty }] }); setToast('Товар добавлен в корзину') }
  const updateQty = (productId, qty) => setCart(current => qty <= 0 ? current.filter(x => x.productId !== productId) : current.map(x => x.productId === productId ? { ...x, qty } : x))
  const removeFromCart = id => { setCart(current => current.filter(x => x.productId !== id)); setToast('Товар удалён из корзины') }
  const cartItems = useMemo(() => cart.map(line => ({ ...line, product: products.find(p => p.id === line.productId) })).filter(x => x.product), [cart])
  const total = cartItems.reduce((sum, line) => sum + line.product.price * line.qty, 0)
  const checkout = () => { if (!cartItems.length) return; const order = { id: `CC-${1050 + orders.length}`, date: new Date().toISOString().slice(0, 10), total, status: 'Новый', items: cart.map(x => ({ ...x })) }; setOrders(current => [order, ...current]); setCart([]); setToast(`Заказ ${order.id} создан в демо-режиме`) }
  const value = { products, cart, cartItems, total, profile, setProfile, orders, setOrders, addToCart, updateQty, removeFromCart, checkout, toast, setToast }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
export const useStore = () => useContext(StoreContext)
