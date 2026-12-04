import { Geolocation } from '@capacitor/geolocation'
export async function posicaoAtual(){
  try{
    const perm = await Geolocation.checkPermissions()
    if(perm.location!=='granted'){ const r=await Geolocation.requestPermissions(); if(r.location!=='granted') throw new Error('PERM') }
    const p = await Geolocation.getCurrentPosition({enableHighAccuracy:true,timeout:15000})
    return { latitude:p.coords.latitude, longitude:p.coords.longitude }
  }catch(e:any){
    if(e?.message==='PERM'||/denied|permission/i.test(e?.message??'')) throw new Error('Permissão de localização desativada. Ative o GPS nas configurações do dispositivo.')
    throw new Error('Não foi possível obter a localização. Verifique o GPS e tente de novo.')
  }
}
