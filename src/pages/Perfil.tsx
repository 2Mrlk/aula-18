import { useEffect, useState } from 'react'
import { Pencil, Check, LogOut } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'; import { dosUsuario, excluir } from '../services/petService'; import { updateName, signOut } from '../services/authService'
import PetCard from '../components/PetCard'; import type { Avistamento } from '../types/pet'
export default function Perfil(){
  const {user,nome}=useAuth(); const [h,setH]=useState<Avistamento[]>([]); const [edit,setEdit]=useState(false); const [n,setN]=useState(nome); const [msg,setMsg]=useState('')
  useEffect(()=>{ if(user) dosUsuario(user.id).then(setH).catch(e=>setMsg(e.message)) },[user])
  async function salvar(){ if(n.trim().length<3) return setMsg('Informe um nome válido.'); try{ await updateName(n.trim()); setEdit(false); setMsg('Nome atualizado.') }catch(e:any){ setMsg(e.message) } }
  return <div className="space-y-5"><div className="card p-5 space-y-3"><h1 className="text-xl font-extrabold text-pine">Meu perfil</h1>
    {edit?<div className="flex gap-2"><input className="inp" value={n} onChange={e=>setN(e.target.value)}/><button className="btn-p" onClick={salvar}><Check size={18}/>Salvar</button></div>:<p className="text-lg font-bold">{nome} <button aria-label="Editar nome" onClick={()=>{setN(nome);setEdit(true)}}><Pencil size={16} className="inline text-leaf"/></button></p>}
    <p className="text-ink/70">{user?.email}</p><p><b>{h.length}</b> avistamentos cadastrados</p>{msg&&<p className="text-sm text-leaf">{msg}</p>}
    <button className="btn-s" onClick={()=>signOut()}><LogOut size={16}/>Sair da conta</button></div>
    <h2 className="font-extrabold text-pine">Histórico</h2>{h.length===0?<p className="card p-5 text-center">Você ainda não registrou avistamentos.</p>:<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{h.map(a=><PetCard key={a.id} a={a} onExcluir={async()=>{ if(confirm('Excluir?')){ try{await excluir(a.id);setH(x=>x.filter(i=>i.id!==a.id))}catch(e:any){setMsg(e.message)} } }}/>)}</div>}</div>
}
