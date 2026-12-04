import { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signUp } from '../services/authService'
export default function Register(){
  const nav=useNavigate(); const [f,setF]=useState({nome:'',email:'',senha:'',conf:''}); const [msg,setMsg]=useState<{t:'e'|'s';m:string}|null>(null); const [busy,setBusy]=useState(false)
  const set=(k:string)=>(e:any)=>setF({...f,[k]:e.target.value})
  async function submit(e:FormEvent){ e.preventDefault()
    if(f.nome.trim().length<3) return setMsg({t:'e',m:'Informe seu nome completo.'})
    if(!/^\S+@\S+\.\S+$/.test(f.email)) return setMsg({t:'e',m:'E-mail inválido.'})
    if(f.senha.length<6) return setMsg({t:'e',m:'A senha deve ter ao menos 6 caracteres.'})
    if(f.senha!==f.conf) return setMsg({t:'e',m:'As senhas não conferem.'})
    setBusy(true); try{ const d=await signUp(f.nome.trim(),f.email,f.senha); if(d.session) nav('/'); else setMsg({t:'s',m:'Conta criada! Confirme seu e-mail para entrar.'}) }catch(x:any){ setMsg({t:'e',m:x.message}) } finally{ setBusy(false) } }
  return <div className="min-h-screen grid place-items-center bg-mint p-4"><form onSubmit={submit} className="card w-full max-w-sm p-6 space-y-3">
    <h1 className="text-2xl font-extrabold text-pine text-center">Criar conta</h1>
    {msg&&<p role="alert" className={`text-sm rounded-lg p-2 ${msg.t==='e'?'bg-alert/10 text-alert':'bg-mint text-pine'}`}>{msg.m}</p>}
    <input className="inp" placeholder="Nome completo" value={f.nome} onChange={set('nome')}/><input className="inp" type="email" placeholder="E-mail" value={f.email} onChange={set('email')}/>
    <input className="inp" type="password" placeholder="Senha" value={f.senha} onChange={set('senha')}/><input className="inp" type="password" placeholder="Confirmar senha" value={f.conf} onChange={set('conf')}/>
    <button className="btn-p w-full" disabled={busy}>{busy?'Criando…':'Criar conta'}</button>
    <p className="text-sm text-center">Já tem conta? <Link to="/login" className="text-leaf font-bold">Entrar</Link></p></form></div>
}
