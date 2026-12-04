import { useState, FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Radar } from 'lucide-react'
import { signIn, resetPassword } from '../services/authService'; import { useAuth } from '../hooks/useAuth'
export default function Login(){
  const {session}=useAuth(); const nav=useNavigate()
  const [email,setEmail]=useState(''); const [senha,setSenha]=useState(''); const [msg,setMsg]=useState<{t:'e'|'s';m:string}|null>(null); const [busy,setBusy]=useState(false)
  if(session) return <Navigate to="/" replace/>
  const ok=/^\S+@\S+\.\S+$/.test(email)
  async function submit(e:FormEvent){ e.preventDefault(); if(!ok||senha.length<6) return setMsg({t:'e',m:'Informe um e-mail válido e senha com 6+ caracteres.'})
    setBusy(true); try{ await signIn(email,senha); nav('/') }catch(x:any){ setMsg({t:'e',m:x.message}) } finally{ setBusy(false) } }
  async function recuperar(){ if(!ok) return setMsg({t:'e',m:'Digite seu e-mail para recuperar a senha.'}); try{ await resetPassword(email); setMsg({t:'s',m:'Enviamos o link de recuperação para seu e-mail.'}) }catch(x:any){ setMsg({t:'e',m:x.message}) } }
  return <div className="min-h-screen grid place-items-center bg-mint p-4"><form onSubmit={submit} className="card w-full max-w-sm p-6 space-y-4">
    <div className="text-center text-pine"><Radar className="mx-auto" size={36}/><h1 className="text-2xl font-extrabold">PetLost Radar</h1><p className="text-sm text-ink/70">Ajude a levar pets de volta para casa.</p></div>
    {msg&&<p role="alert" className={`text-sm rounded-lg p-2 ${msg.t==='e'?'bg-alert/10 text-alert':'bg-mint text-pine'}`}>{msg.m}</p>}
    <input className="inp" type="email" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/>
    <input className="inp" type="password" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)} autoComplete="current-password"/>
    <button className="btn-p w-full" disabled={busy}>{busy?'Entrando…':'Entrar'}</button>
    <div className="flex justify-between text-sm"><button type="button" onClick={recuperar} className="text-leaf font-bold">Esqueci a senha</button><Link to="/cadastro" className="text-leaf font-bold">Criar conta</Link></div></form></div>
}
