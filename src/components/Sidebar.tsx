import { NavLink } from 'react-router-dom'
import { Radar, LogOut } from 'lucide-react'
import { NAV } from './nav'; import { signOut } from '../services/authService'
export default function Sidebar(){
  return <aside className="hidden md:flex w-64 shrink-0 bg-pine text-white flex-col p-5 sticky top-0 h-screen">
    <div className="flex items-center gap-2 text-xl font-extrabold mb-8"><Radar/>PetLost Radar</div>
    <nav className="flex-1 space-y-1">{NAV.map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'} className={({isActive})=>`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${isActive?'bg-leaf font-bold':'hover:bg-white/10'}`}><n.icon size={18}/>{n.label}</NavLink>)}</nav>
    <button onClick={()=>signOut()} className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/10"><LogOut size={18}/>Sair</button></aside>
}
