# PetLost Radar

React + Vite + TS + Tailwind + Capacitor + Supabase.

## 1. Supabase
1. Crie um projeto em supabase.com.
2. SQL Editor → cole e execute `supabase/schema.sql` (tabela, RLS, Realtime, bucket `pets-perdidos` e policies de Storage).
3. Authentication → URL Configuration: defina a Site URL. Para testes, desative "Confirm email" se quiser login imediato.
4. Settings → API: copie **Project URL** e **anon key** (nunca use a `service_role` no frontend).

## 2. Rodar localmente
```bash
cp .env.example .env   # preencha as credenciais
npm install
npm run dev
```

## 3. Android / APK
```bash
npm run build
npx cap add android    # uma vez; commite a pasta android/
npx cap sync android
```
Em `android/app/src/main/AndroidManifest.xml` adicione dentro de `<manifest>`:
```xml
<uses-permission android:name="android.permission.CAMERA"/>
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
<uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM"/>
```
Local: `cd android && ./gradlew assembleDebug` → `android/app/build/outputs/apk/debug/app-debug.apk`.

## 4. GitHub + CI
```bash
git init && git add . && git commit -m "PetLost Radar"
git branch -M main && git remote add origin https://github.com/SEU_USUARIO/petlost-radar.git && git push -u origin main
```
Em Settings → Secrets and variables → Actions, crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
Cada push na `main` gera o APK em Actions → artefato `petlost-radar-apk`.

## 5. Notificações
- Notificação local é disparada no aparelho de quem registra e, via **Supabase Realtime**, nos aparelhos de outros usuários com o app em execução.
- Com o app **fechado**, é necessário push: configure Firebase Cloud Messaging (`@capacitor/push-notifications`), guarde os tokens numa tabela e dispare via Database Webhook + Edge Function a cada INSERT.
