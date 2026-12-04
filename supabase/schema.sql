CREATE TABLE IF NOT EXISTS public.avistamentos_pets (
 id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 raca_cor TEXT NOT NULL, coleira_visivel TEXT NOT NULL, foto_url TEXT NOT NULL,
 latitude DOUBLE PRECISION NOT NULL, longitude DOUBLE PRECISION NOT NULL,
 criado_em TIMESTAMPTZ DEFAULT NOW());
ALTER TABLE public.avistamentos_pets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Usuarios autenticados visualizam avistamentos_pets" ON public.avistamentos_pets FOR SELECT TO authenticated USING (true);
CREATE POLICY "Usuario insere proprio registro em avistamentos_pets" ON public.avistamentos_pets FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Usuario edita proprio registro em avistamentos_pets" ON public.avistamentos_pets FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Usuario exclui proprio registro em avistamentos_pets" ON public.avistamentos_pets FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_avist_criado ON public.avistamentos_pets (criado_em DESC);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.avistamentos_pets;

-- Storage: bucket publico, 5MB, jpg/png
INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
VALUES ('pets-perdidos','pets-perdidos',true,5242880,ARRAY['image/jpeg','image/png'])
ON CONFLICT (id) DO UPDATE SET public=true,file_size_limit=5242880,allowed_mime_types=ARRAY['image/jpeg','image/png'];
CREATE POLICY "Leitura publica pets-perdidos" ON storage.objects FOR SELECT USING (bucket_id='pets-perdidos');
CREATE POLICY "Upload na propria pasta" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id='pets-perdidos' AND (storage.foldername(name))[1]=auth.uid()::text);
CREATE POLICY "Dono altera arquivos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id='pets-perdidos' AND owner_id=auth.uid()::text);
CREATE POLICY "Dono exclui arquivos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id='pets-perdidos' AND owner_id=auth.uid()::text);
