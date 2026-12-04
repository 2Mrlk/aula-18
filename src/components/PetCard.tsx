import { MapPin, Clock, ExternalLink, Trash2 } from 'lucide-react'
import { Avistamento, fmt, gmaps } from '../types/pet'
export default function PetCard({a,onDetalhes,onExcluir}:{a:Avistamento;onDetalhes?:()=>void;onExcluir?:()=>void}){
  return <article className="card overflow-hidden fade">
    <img src={a.foto_url} alt={a.raca_cor} loading="lazy" className="h-44 w-full object-cover bg-mint"/>
    <div className="p-4 space-y-2"><h3 className="font-extrabold text-pine">{a.raca_cor}</h3>
      <p className="text-sm">Coleira: <b>{a.coleira_visivel}</b></p>
      <p className="text-xs text-ink/70 flex items-center gap-1"><MapPin size={14}/>{a.latitude.toFixed(5)}, {a.longitude.toFixed(5)}</p>
      <p className="text-xs text-ink/70 flex items-center gap-1"><Clock size={14}/>{fmt(a.criado_em)}</p>
      <div className="flex gap-2 pt-1 flex-wrap">{onDetalhes&&<button className="btn-s text-sm" onClick={onDetalhes}>Ver detalhes</button>}
        <a className="btn-p text-sm" href={gmaps(a)} target="_blank" rel="noreferrer"><ExternalLink size={14}/>Google Maps</a>
        {onExcluir&&<button className="btn text-sm text-alert bg-alert/10" onClick={onExcluir}><Trash2 size={14}/>Excluir</button>}</div></div></article>
}
