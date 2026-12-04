import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Eye, ClipboardList } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'; import { listar, contarTotal, dosUsuario } from '../services/petService'
import PetCard from '../components/PetCard'; import type { Avistamento } from '../types/pet'
export default function Dashboard(){
  const {user,nome}=useAuth(); const [total,setTotal]=useState(0); const [meus,setMeus]=useState(0); const [rec,setRec]=useState<Avistamento[]>([]); const [erro,setErro]=useState(''); const [loading,setLoading]=useState(true)
  useEffect(()=>{ if(!user) return; Promise.all([contarTotal(),dosUsuario(user.id),listar(0)]).then(([t,m,l])=>{setTotal(t);setMeus(m.length);setRec(l.items.slice(0,6))}).catch(e=>setErro(e.message)).finally(()=>setLoading(false)) },[user])
  const Stat=({i,v,l}:{i:any;v:number;l:string})=><div className="card p-4 flex items-center gap-3"><div className="bg-mint text-leaf rounded-xl p-3">{i}</div><div><p className="text-2xl font-extrabold text-pine">{v}</p><p className="text-sm text-ink/70">{l}</p></div></div>
  return <div className="space-y-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-extrabold text-pine">Olá, {nome.split(' ')[0]}!</h1><p className="text-ink/70">Veja o que a comunidade encontrou hoje.</p></div>
    <Link to="/novo" className="btn-p text-lg px-6 py-3"><Camera/>Registrar avistamento</Link></div>
    {erro&&<p className="text-alert">{erro}</p>}
    <div className="grid sm:grid-cols-2 gap-4"><Stat i={<Eye/>} v={total} l="animais avistados"/><Stat i={<ClipboardList/>} v={meus} l="seus registros"/></div>
    <h2 className="font-extrabold text-pine">Últimos avistamentos</h2>
    {loading?<p>Carregando…</p>:rec.length===0?<p className="card p-6 text-center">Nenhum avistamento ainda. <Link to="/novo" className="text-leaf font-bold">Registre o primeiro.</Link></p>:<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{rec.map(a=><PetCard key={a.id} a={a}/>)}</div>}</div>
}
