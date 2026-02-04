-- =============================================================================
-- VID-A eCommerce: Trigger para Crear Perfiles Automáticamente
-- =============================================================================
-- Ejecutar este SQL en Supabase SQL Editor para arreglar el problema
-- de usuarios compradores que no aparecen en la tabla profiles
-- =============================================================================

-- 1. Crear la función que se ejecutará cuando un usuario se registre
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role, created_at)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'buyer'),
    NOW()
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Eliminar el trigger si ya existe (para evitar errores)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- 3. Crear el trigger que se dispara al crear un nuevo usuario
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. (Opcional) Insertar perfiles retroactivos para usuarios que ya existen
-- pero no tienen perfil. Esto es seguro porque usa ON CONFLICT DO NOTHING.
INSERT INTO public.profiles (id, full_name, role, created_at)
SELECT 
  au.id,
  COALESCE(au.raw_user_meta_data->>'full_name', au.email),
  COALESCE(au.raw_user_meta_data->>'role', 'buyer'),
  au.created_at
FROM auth.users au
LEFT JOIN public.profiles p ON au.id = p.id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- FIN DEL SCRIPT
-- =============================================================================
-- Después de ejecutar esto, todos los nuevos usuarios que se registren
-- tendrán automáticamente un perfil creado en la tabla profiles.
-- =============================================================================
