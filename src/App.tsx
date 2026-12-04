import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'; import Register from './pages/Register'; import Dashboard from './pages/Dashboard'
import NovoAvistamento from './pages/NovoAvistamento'; import Avistamentos from './pages/Avistamentos'; import Mapa from './pages/Mapa'; import Perfil from './pages/Perfil'
export default function App(){
  return <Routes><Route path="/login" element={<Login/>}/><Route path="/cadastro" element={<Register/>}/>
    <Route element={<ProtectedRoute/>}><Route index element={<Dashboard/>}/><Route path="novo" element={<NovoAvistamento/>}/><Route path="avistamentos" element={<Avistamentos/>}/><Route path="mapa" element={<Mapa/>}/><Route path="perfil" element={<Perfil/>}/></Route>
    <Route path="*" element={<Navigate to="/" replace/>}/></Routes>
}
