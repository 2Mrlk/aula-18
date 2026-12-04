export interface Avistamento { id:string; user_id:string; raca_cor:string; coleira_visivel:string; foto_url:string; latitude:number; longitude:number; criado_em:string }
export const gmaps = (a:{latitude:number;longitude:number}) => `https://www.google.com/maps?q=${a.latitude},${a.longitude}`
export const fmt = (d:string) => new Date(d).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})
