import { supabase } from './supabase'
export const signIn = async (email:string,password:string) => { const {error}=await supabase.auth.signInWithPassword({email,password}); if(error) throw new Error(error.message.includes('Invalid login')?'E-mail ou senha incorretos.':error.message) }
export const signUp = async (nome:string,email:string,password:string) => { const {data,error}=await supabase.auth.signUp({email,password,options:{data:{nome_completo:nome}}}); if(error) throw new Error(error.message); return data }
export const resetPassword = async (email:string) => { const {error}=await supabase.auth.resetPasswordForEmail(email); if(error) throw new Error(error.message) }
export const updateName = async (nome:string) => { const {error}=await supabase.auth.updateUser({data:{nome_completo:nome}}); if(error) throw new Error(error.message) }
export const signOut = () => supabase.auth.signOut()
