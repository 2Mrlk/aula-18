import { Radar, LogOut } from 'lucide-react'
import { signOut } from '../services/authService'
export default function Header(){
  return <header className="md:hidden sticky top-0 z-20 bg-pine text-white px-4 py-3 flex items-center justify-between"><span className="flex items-center gap-2 font-extrabold"><Radar size={22}/>PetLost Radar</span><button aria-label="Sair" onClick={()=>signOut()}><LogOut size={20}/></button></header>
}
