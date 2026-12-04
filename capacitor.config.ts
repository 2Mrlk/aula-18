import type { CapacitorConfig } from '@capacitor/cli'
const config: CapacitorConfig = { appId:'br.com.petlost.radar', appName:'PetLost Radar', webDir:'dist',
 plugins:{ LocalNotifications:{ smallIcon:'ic_launcher', iconColor:'#26966B' } } }
export default config
