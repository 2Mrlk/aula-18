import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'; import 'leaflet/dist/leaflet.css'
import { todos } from '../services/petService'; import { Avistamento, fmt, gmaps } from '../types/pet'
const icon=L.divIcon({className:'',html:'<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#26966B;border:3px solid #fff;box-shadow:0 1px 4px #0006"></div>',iconSize:[22,22],iconAnchor:[11,22],popupAnchor:[0,-22]})
export default function Mapa(){
  const [d,setD]=useState<Avistamento[]>([]); const [erro,setErro]=useState(''); const [loading,setLoading]=useState(true)
  useEffect(()=>{ todos().then(setD).catch(e=>setErro(e.message)).finally(()=>setLoading(false)) },[])
  const c:[number,number]=d[0]?[d[0].latitude,d[0].longitude]:[-23.5505,-46.6333]
  return <div className="space-y-3"><h1 className="text-2xl font-extrabold text-pine">Mapa de avistamentos</h1>{erro&&<p className="text-alert">{erro}</p>}{loading&&<p>Carregando…</p>}
    {!loading&&<MapContainer key={d.length} center={c} zoom={13} className="h-[65vh] rounded-2xl z-0"><TileLayer attribution='&copy; OpenStreetMap' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"/>
      {d.map(a=><Marker key={a.id} position={[a.latitude,a.longitude]} icon={icon}><Popup><img src={a.foto_url} alt={a.raca_cor} style={{width:180,borderRadius:8}}/><b>{a.raca_cor}</b><br/>Coleira: {a.coleira_visivel}<br/>{fmt(a.criado_em)}<br/><a href={gmaps(a)} target="_blank" rel="noreferrer">Abrir no Google Maps</a></Popup></Marker>)}</MapContainer>}</div>
}
