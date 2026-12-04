import { supabase } from './supabase'
export async function uploadFoto(userId:string, blob:Blob){
  if(!['image/jpeg','image/png'].includes(blob.type)) throw new Error('Use imagem JPG ou PNG.')
  if(blob.size>5*1024*1024) throw new Error('A imagem deve ter no máximo 5 MB.')
  const ext = blob.type==='image/png'?'png':'jpg'
  const path = `${userId}/${crypto.randomUUID()}.${ext}`
  const {error}=await supabase.storage.from('pets-perdidos').upload(path,blob,{contentType:blob.type})
  if(error) throw new Error('Falha no upload: '+error.message)
  return supabase.storage.from('pets-perdidos').getPublicUrl(path).data.publicUrl
}
