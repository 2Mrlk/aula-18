import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { listar, excluir, PAGE, Filtro } from '../services/petService'; import { useAuth } from '../hooks/useAuth'
import PetCard from '../components/PetCard'; import { Avistamento, fmt, gmaps } from '../types/pet'
export default function Avistamentos(){
  const {user}=useAuth(); const [items,setItems]=useState<Avistamento[]>([]); const [total,setTotal]=useState(0); const [page,setPage]=useState(0)
  const [f,setF]=useState<Filtro>({}); const [busca,setBusca]=useState(''); const [loading,setLoading]=useState(false); const [erro,setErro]=useState(''); const [sel,setSel]=useState<Avistamento|null>(null)
  useEffect(()=>{ const t=setTimeout(()=>setF(x=>({...x,busca})),350); return ()=>clearTimeout(t) },[busca])
  useEffect(()=>{ setLoading(true);setErro(''); listar(page,f).then(r=>{setItems(p=>page===0?r.items:[...p,...r.items]);setTotal(r.total)}).catch(e=>setErro(e.message)).finally(()=>setLoading(false)) },[page,f])
  const mudar=(x:Filtro)=>{setPage(0);setF({...f,...x})}
  async function del(a:Avistamento){ if(!confirm('Excluir este avistamento?')) return; try{ await excluir(a.id); setItems(i=>i.filter(x=>x.id!==a.id)); setTotal(t=>t-1) }catch(e:any){ setErro(e.message) } }
  return <div className="space-y-4"><h1 className="text-2xl font-extrabold text-pine">Avistamentos</h1>
    <div className="card p-3 grid sm:grid-cols-3 gap-2"><div className="relative"><Search size={16} className="absolute left-3 top-3.5 text-ink/50"/><input className="inp pl-9" placeholder="Buscar raça ou cor" value={busca} onChange={e=>setBusca(e.target.value)}/></div>
      <input className="inp" type="date" value={f.data??''} onChange={e=>mudar({data:e.target.value||undefined})}/>
      <select className="inp" value={f.coleira??''} onChange={e=>mudar({coleira:e.target.value||undefined})}><option value="">Coleira: todas</option><option>Sim</option><option>Não</option><option>Não identificado</option></select></div>
    {erro&&<p className="text-alert">{erro}</p>}
    {!loading&&items.length===0?<p className="card p-6 text-center">Nenhum avistamento encontrado com esses filtros.</p>:<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{items.map(a=><PetCard key={a.id} a={a} onDetalhes={()=>setSel(a)} onExcluir={a.user_id===user?.id?()=>del(a):undefined}/>)}</div>}
    {loading&&<p className="text-center">Carregando…</p>}
    {items.length<total&&!loading&&<button className="btn-s mx-auto flex" onClick={()=>setPage(page+1)}>Carregar mais ({total-items.length} restantes)</button>}
    {sel&&<div className="fixed inset-0 z-30 bg-black/50 grid place-items-center p-4" onClick={()=>setSel(null)}><div className="card max-w-md w-full overflow-hidden fade" onClick={e=>e.stopPropagation()}>
      <img src={sel.foto_url} alt={sel.raca_cor} className="w-full max-h-72 object-cover"/><div className="p-5 space-y-2"><div className="flex justify-between"><h2 className="font-extrabold text-pine text-lg">{sel.raca_cor}</h2><button aria-label="Fechar" onClick={()=>setSel(null)}><X/></button></div>
      <p>Coleira: <b>{sel.coleira_visivel}</b></p><p>Coordenadas: {sel.latitude}, {sel.longitude}</p><p>Avistado em {fmt(sel.criado_em)}</p><a className="btn-p w-full" href={gmaps(sel)} target="_blank" rel="noreferrer">Abrir no Google Maps</a></div></div></div>}</div>
}
