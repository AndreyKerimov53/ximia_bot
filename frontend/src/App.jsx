import { Routes, Route } from 'react-router-dom'
import { StoreProvider } from './context/Store'
import Layout from './components/Layout'
import Menu from './pages/Menu'
import Profile from './pages/Profile'
import Search from './pages/Search'
import Referral from './pages/Referral'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import OrderView from './pages/OrderView'
import Admin from './pages/Admin'
function RoutedApp() { return <Layout><Routes><Route path="/" element={<Menu />} /><Route path="/profile" element={<Profile />} /><Route path="/search" element={<Search />} /><Route path="/referral" element={<Referral />} /><Route path="/cart" element={<Cart />} /><Route path="/orders" element={<Orders />} /><Route path="/orders/:id" element={<OrderView />} /><Route path="/admin" element={<Admin />} /></Routes></Layout> }
export default function App() { return <StoreProvider><RoutedApp /></StoreProvider> }
