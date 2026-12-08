CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 display_name text NOT NULL DEFAULT '',
 distribution text NOT NULL DEFAULT 'Ubuntu',
 processor text NOT NULL DEFAULT '',
 ram text NOT NULL DEFAULT '',
 storage text NOT NULL DEFAULT '',
 gpu text NOT NULL DEFAULT '',
 theme text NOT NULL DEFAULT 'default',
 custom_color text NOT NULL DEFAULT '#a3ff12',
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own profile" ON public.profiles FOR SELECT TO authenticated USING ((select auth.uid()) = id);
CREATE POLICY "Update own profile" ON public.profiles FOR UPDATE TO authenticated USING ((select auth.uid()) = id) WITH CHECK ((select auth.uid()) = id);
CREATE FUNCTION public.create_linuxhub_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 INSERT INTO public.profiles (id, display_name, distribution) VALUES (NEW.id, left(coalesce(NEW.raw_user_meta_data->>'display_name', ''),100), left(coalesce(nullif(NEW.raw_user_meta_data->>'distribution',''), 'Ubuntu'),100));
 RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.create_linuxhub_profile() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER linuxhub_profile_on_signup AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_linuxhub_profile();