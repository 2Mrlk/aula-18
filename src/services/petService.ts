import { supabase } from './supabase'
import type { Avistamento } from '../types/pet'
export interface Filtro { busca?:string; coleira?:string; data?:string }
export const PAGE = 12
export async function listar(page:number, f:Filtro={}){
  let q = supabase.from('avistamentos_pets').select('*',{count:'exact'}).order('criado_em',{ascending:false}).range(page*PAGE,page*PAGE+PAGE-1)
  if(f.busca) q=q.ilike('raca_cor',`%${f.busca}%`)
  if(f.coleira) q=q.eq('coleira_visivel',f.coleira)
  if(f.data){ const d=new Date(f.data+'T00:00:00'); const n=new Date(d.getTime()+864e5); q=q.gte('criado_em',d.toISOString()).lt('criado_em',n.toISOString()) }
  const {data,error,count}=await q; if(error) throw new Error(error.message)
  return {items:(data??[]) as Avistamento[], total:count??0}
}
export async function todos(){ const {data,error}=await supabase.from('avistamentos_pets').select('*').order('criado_em',{ascending:false}).limit(500); if(error) throw new Error(error.message); return data as Avistamento[] }
export async function contarTotal(){ const {count,error}=await supabase.from('avistamentos_pets').select('*',{count:'exact',head:true}); if(error) throw new Error(error.message); return count??0 }
export async function dosUsuario(uid:string){ const {data,error}=await supabase.from('avistamentos_pets').select('*').eq('user_id',uid).order('criado_em',{ascending:false}); if(error) throw new Error(error.message); return data as Avistamento[] }
export async function criar(a:Omit<Avistamento,'id'|'criado_em'>){ const {data,error}=await supabase.from('avistamentos_pets').insert(a).select().single(); if(error) throw new Error('Não foi possível salvar: '+error.message); return data as Avistamento }
export async function excluir(id:string){ const {error}=await supabase.from('avistamentos_pets').delete().eq('id',id); if(error) throw new Error(error.message) }
