import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Header from './Header'; import Sidebar from './Sidebar'; import BottomNavigation from './BottomNavigation'
export default function ProtectedRoute(){
  const {session,loading}=useAuth()
  if(loading) return <div className="min-h-screen grid place-items-center text-pine font-bold">Carregando…</div>
  if(!session) return <Navigate to="/login" replace/>
  return <div className="min-h-screen md:flex"><Sidebar/><div className="flex-1 min-w-0 pb-20 md:pb-0"><Header/><main className="p-4 md:p-8 max-w-6xl mx-auto fade"><Outlet/></main></div><BottomNavigation/></div>
}
