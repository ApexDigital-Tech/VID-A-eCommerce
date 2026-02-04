-- =============================================================================
-- VID-A eCommerce: Configuración de Rol Admin Superusuario
-- =============================================================================
-- Ejecutar este SQL en Supabase SQL Editor
-- =============================================================================

-- 1. Asegurarse de que la tabla profiles tenga la columna role
-- (si no existe, esto la agregará)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                 WHERE table_name = 'profiles' AND column_name = 'role') THEN
    ALTER TABLE public.profiles ADD COLUMN role TEXT DEFAULT 'buyer';
  END IF;
END $$;

-- 2. Crear un usuario Admin (reemplaza el email con el tuyo)
-- IMPORTANTE: El usuario debe existir en auth.users primero (haberse registrado)
-- Este comando actualiza el rol de un usuario existente a 'admin'

-- Ejemplo: Actualizar ecotraffic.bo@gmail.com como admin
UPDATE public.profiles
SET role = 'admin'
WHERE full_name ILIKE '%ecotraffic%' OR id IN (
  SELECT id FROM auth.users WHERE email = 'ecotraffic.bo@gmail.com'
);

-- 3. También necesitamos actualizar los user_metadata en auth.users
-- para que el frontend pueda verificar el rol inmediatamente

-- Función para sincronizar el rol del perfil con auth.users
CREATE OR REPLACE FUNCTION sync_profile_role_to_auth()
RETURNS trigger AS $$
BEGIN
  -- Actualizar user_metadata en auth.users cuando cambia el rol en profiles
  UPDATE auth.users
  SET raw_user_meta_data = raw_user_meta_data || jsonb_build_object('role', NEW.role)
  WHERE id = NEW.id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para sincronizar automáticamente
DROP TRIGGER IF EXISTS sync_role_trigger ON public.profiles;
CREATE TRIGGER sync_role_trigger
  AFTER UPDATE OF role ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION sync_profile_role_to_auth();

-- 4. Sincronizar roles existentes (one-time sync)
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
-- VERIFICACIÓN: Ver usuarios y sus roles
-- =============================================================================
SELECT 
  p.id,
  p.full_name,
  p.role,
  au.email,
  au.raw_user_meta_data->>'role' as auth_role
FROM public.profiles p
LEFT JOIN auth.users au ON p.id = au.id
ORDER BY p.role DESC, p.created_at DESC;

-- =============================================================================
-- ASIGNAR ADMIN MANUALMENTE (descomenta y modifica según necesites)
-- =============================================================================

-- Opción 1: Por email
-- UPDATE public.profiles SET role = 'admin' 
-- WHERE id = (SELECT id FROM auth.users WHERE email = 'tu-email@example.com');

-- Opción 2: Por ID de usuario
-- UPDATE public.profiles SET role = 'admin' WHERE id = 'uuid-del-usuario';

-- =============================================================================
-- NOTA IMPORTANTE
-- =============================================================================
-- Después de ejecutar este script y asignar un admin:
-- 1. El usuario admin debe cerrar sesión
-- 2. Volver a iniciar sesión
-- 3. Navegar a /admin/dashboard 
-- =============================================================================
