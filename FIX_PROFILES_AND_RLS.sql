-- =============================================================================
-- VID-A eCommerce: FIX PERFILES FALTANTES
-- =============================================================================
-- Ejecutar en Supabase SQL Editor
-- =============================================================================

-- 1. CREAR EL TRIGGER para nuevos usuarios (si no existe)
-- =============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role, region)
  VALUES (
    NEW.id, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email), 
    COALESCE(NEW.raw_user_meta_data->>'role', 'buyer'),
    'Sin región'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recrear el trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW 
  EXECUTE FUNCTION public.handle_new_user();

-- =============================================================================
-- 2. CREAR PERFILES FALTANTES para usuarios existentes
-- =============================================================================

INSERT INTO public.profiles (id, full_name, role, region, created_at)
SELECT 
  au.id,
  COALESCE(au.raw_user_meta_data->>'full_name', au.email) as full_name,
  COALESCE(au.raw_user_meta_data->>'role', 'buyer') as role,
  'Sin región' as region,
  au.created_at
FROM auth.users au
WHERE NOT EXISTS (
  SELECT 1 FROM public.profiles p WHERE p.id = au.id
);

-- =============================================================================
-- 3. SINCRONIZAR ROLES de profiles a auth.users metadata
-- =============================================================================

-- Actualizar la metadata de auth.users con el rol del perfil
DO $$
DECLARE
  profile_record RECORD;
BEGIN
  FOR profile_record IN 
    SELECT id, role FROM public.profiles WHERE role IS NOT NULL
  LOOP
    UPDATE auth.users
    SET raw_user_meta_data = COALESCE(raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('role', profile_record.role)
    WHERE id = profile_record.id;
  END LOOP;
END $$;

-- =============================================================================
-- 4. VERIFICAR RESULTADOS
-- =============================================================================

SELECT 
  au.email,
  p.full_name,
  p.role as profile_role,
  au.raw_user_meta_data->>'role' as auth_role,
  p.region,
  p.created_at
FROM auth.users au
LEFT JOIN public.profiles p ON au.id = p.id
ORDER BY au.created_at DESC;

-- =============================================================================
-- 5. FIX RLS POLICIES para que Admin pueda ver todo
-- =============================================================================

-- Política para profiles: Admin puede ver todos
DROP POLICY IF EXISTS "Admin can view all profiles" ON public.profiles;
CREATE POLICY "Admin can view all profiles"
  ON public.profiles
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL AND (
      EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role = 'admin'
      )
      OR id = auth.uid()
    )
  );

-- Política para products: Admin puede ver todos
DROP POLICY IF EXISTS "Admin can view all products" ON public.products;
CREATE POLICY "Admin can view all products"
  ON public.products
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL AND (
      EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role = 'admin'
      )
      OR producer_id = auth.uid()
      OR true  -- Productos son públicos para catálogo
    )
  );

-- Política para orders: Admin puede ver todos
DROP POLICY IF EXISTS "Admin can view all orders" ON public.orders;
CREATE POLICY "Admin can view all orders"
  ON public.orders
  FOR SELECT
  USING (
    auth.uid() IS NOT NULL AND (
      EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role = 'admin'
      )
      OR user_id = auth.uid()
    )
  );

-- =============================================================================
-- 6. RESULTADO FINAL
-- =============================================================================
SELECT 
  '✅ Script completado' as status,
  (SELECT COUNT(*) FROM public.profiles) as total_profiles,
  (SELECT COUNT(*) FROM auth.users) as total_auth_users,
  (SELECT COUNT(*) FROM public.profiles WHERE role = 'admin') as admins,
  (SELECT COUNT(*) FROM public.profiles WHERE role = 'producer') as producers,
  (SELECT COUNT(*) FROM public.profiles WHERE role = 'buyer') as buyers;
