import { createContext, useEffect, useState, ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '../services/supabase'
import { ouvirNovos, pedirPermissao } from '../services/notificationService'
export const AuthContext = createContext<{session:Session|null;user:User|null;loading:boolean;nome:string}>({session:null,user:null,loading:true,nome:''})
export function AuthProvider({children}:{children:ReactNode}){
  const [session,setSession]=useState<Session|null>(null); const [loading,setLoading]=useState(true)
  useEffect(()=>{ supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false)})
    const {data:s}=supabase.auth.onAuthStateChange((_e,ss)=>setSession(ss)); return ()=>s.subscription.unsubscribe() },[])
  const uid=session?.user.id
  useEffect(()=>{ if(!uid) return; pedirPermissao(); return ouvirNovos(uid) },[uid])
  const user=session?.user??null
  return <AuthContext.Provider value={{session,user,loading,nome:user?.user_metadata?.nome_completo??user?.email??''}}>{children}</AuthContext.Provider>
}
