import { LocalNotifications } from '@capacitor/local-notifications'
import { supabase } from './supabase'
import type { Avistamento } from '../types/pet'
export async function pedirPermissao(){ try{ const r=await LocalNotifications.requestPermissions(); return r.display==='granted' }catch{ return false } }
export async function notificarAvistamento(a:Avistamento){
  try{ await LocalNotifications.schedule({notifications:[{id:Math.floor(Date.now()%2147483647),title:'PetLost Radar — Novo avistamento!',body:`Um animal foi avistado: ${a.raca_cor}.`,schedule:{at:new Date(Date.now()+500)}}]}) }catch(e){ console.warn('Notificação indisponível',e) }
}
/** Supabase Realtime: notifica este dispositivo quando OUTRO usuário registra um avistamento (app em execução).
 *  Com o app fechado é preciso push (FCM) disparado por Edge Function — veja README. */
export function ouvirNovos(meuId:string){
  const ch = supabase.channel('novos-avistamentos').on('postgres_changes',{event:'INSERT',schema:'public',table:'avistamentos_pets'},p=>{
    const a=p.new as Avistamento; if(a.user_id!==meuId) notificarAvistamento(a) }).subscribe()
  return ()=>{ supabase.removeChannel(ch) }
}
