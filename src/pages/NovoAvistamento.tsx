import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera as Cam, Image as Img, MapPin, RefreshCw } from 'lucide-react'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { useAuth } from '../hooks/useAuth'; import { useLocation } from '../hooks/useLocation'
import { uploadFoto } from '../services/storageService'; import { criar } from '../services/petService'; import { notificarAvistamento } from '../services/notificationService'
export default function NovoAvistamento(){
  const {user}=useAuth(); const nav=useNavigate(); const {pos,erro:locErro,loading:locLoad,atualizar}=useLocation()
  const [raca,setRaca]=useState(''); const [coleira,setColeira]=useState(''); const [foto,setFoto]=useState<{blob:Blob;url:string}|null>(null)
  const [msg,setMsg]=useState<{t:'e'|'s';m:string}|null>(null); const [busy,setBusy]=useState(false)
  async function capturar(source:CameraSource){
    try{ const p=await Camera.getPhoto({quality:75,width:1280,resultType:CameraResultType.Uri,source,correctOrientation:true})
      const blob=await (await fetch(p.webPath!)).blob(); const type=blob.type==='image/png'?'image/png':'image/jpeg'
      setFoto({blob:blob.slice(0,blob.size,type),url:p.webPath!}) }
    catch(e:any){ if(!/cancel/i.test(e?.message??'')) setMsg({t:'e',m:'Não foi possível acessar a câmera/galeria. Verifique as permissões.'}) } }
  async function submit(e:FormEvent){ e.preventDefault(); if(!user) return
    if(raca.trim().length<2) return setMsg({t:'e',m:'Informe a raça ou cor do animal.'})
    if(!coleira) return setMsg({t:'e',m:'Informe se a coleira está visível.'})
    if(!foto) return setMsg({t:'e',m:'Adicione uma fotografia do animal.'})
    if(!pos) return setMsg({t:'e',m:'Aguarde a localização GPS ou toque em atualizar.'})
    setBusy(true); setMsg(null)
    try{ const foto_url=await uploadFoto(user.id,foto.blob)
      const a=await criar({user_id:user.id,raca_cor:raca.trim(),coleira_visivel:coleira,foto_url,latitude:pos.latitude,longitude:pos.longitude})
      await notificarAvistamento(a); setMsg({t:'s',m:'Avistamento registrado com sucesso!'}); setTimeout(()=>nav('/avistamentos'),1200)
    }catch(x:any){ setMsg({t:'e',m:x.message}) } finally{ setBusy(false) } }
  return <form onSubmit={submit} className="card p-5 max-w-xl mx-auto space-y-4"><h1 className="text-xl font-extrabold text-pine">Registrar avistamento</h1>
    {msg&&<p role="alert" className={`text-sm rounded-lg p-2 ${msg.t==='e'?'bg-alert/10 text-alert':'bg-mint text-pine'}`}>{msg.m}</p>}
    {foto?<img src={foto.url} alt="Prévia" className="w-full h-56 object-cover rounded-xl"/>:<div className="h-40 rounded-xl bg-mint grid place-items-center text-pine/60">Nenhuma foto selecionada</div>}
    <div className="flex gap-2"><button type="button" className="btn-s flex-1" onClick={()=>capturar(CameraSource.Camera)}><Cam size={18}/>{foto?'Tirar outra':'Tirar foto'}</button><button type="button" className="btn-s flex-1" onClick={()=>capturar(CameraSource.Photos)}><Img size={18}/>Galeria</button></div>
    <input className="inp" placeholder="Raça ou cor (ex.: caramelo, gato preto)" value={raca} onChange={e=>setRaca(e.target.value)}/>
    <select className="inp" value={coleira} onChange={e=>setColeira(e.target.value)}><option value="">Coleira visível?</option><option>Sim</option><option>Não</option><option>Não identificado</option></select>
    <div className="rounded-xl bg-paper p-3 text-sm space-y-2"><div className="flex items-center justify-between"><span className="flex items-center gap-1 font-bold text-pine"><MapPin size={16}/>Localização GPS</span>
      <button type="button" className="text-leaf font-bold flex items-center gap-1" onClick={atualizar} disabled={locLoad}><RefreshCw size={14} className={locLoad?'animate-spin':''}/>Atualizar</button></div>
      {pos?<p>Lat {pos.latitude.toFixed(6)} · Lng {pos.longitude.toFixed(6)}</p>:<p>{locLoad?'Obtendo localização…':'Sem localização.'}</p>}{locErro&&<p className="text-alert">{locErro}</p>}</div>
    <button className="btn-p w-full" disabled={busy}>{busy?'Enviando…':'Enviar avistamento'}</button></form>
}
