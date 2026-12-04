import { useCallback, useEffect, useState } from 'react'
import { posicaoAtual } from '../services/locationService'
export function useLocation(){
  const [pos,setPos]=useState<{latitude:number;longitude:number}|null>(null); const [erro,setErro]=useState(''); const [loading,setLoading]=useState(false)
  const atualizar=useCallback(async()=>{ setLoading(true);setErro(''); try{setPos(await posicaoAtual())}catch(e:any){setErro(e.message)} finally{setLoading(false)} },[])
  useEffect(()=>{atualizar()},[atualizar])
  return {pos,erro,loading,atualizar}
}
