import { NavLink } from 'react-router-dom'
import { NAV } from './nav'
export default function BottomNavigation(){
  return <nav className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-white border-t border-pine/10 grid grid-cols-5 pb-[env(safe-area-inset-bottom)]">
    {NAV.map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'} className={({isActive})=>`flex flex-col items-center py-2 text-xs ${isActive?'text-leaf font-bold':'text-ink/60'}`}><n.icon size={22}/>{n.label}</NavLink>)}</nav>
}
