-- Default categories to be inserted after user registration
-- These should be inserted via a Supabase function or on first login

-- This is a template. The actual insertion happens in the app
-- when a new user is created, using the user's ID.

-- Example categories:
-- INSERT INTO categories (user_id, nome, cor, essencial) VALUES
--   ($USER_ID, 'Alimentação', '#EF4444', true),
--   ($USER_ID, 'Moradia', '#F59E0B', true),
--   ($USER_ID, 'Transporte', '#3B82F6', true),
--   ($USER_ID, 'Saúde', '#10B981', true),
--   ($USER_ID, 'Educação', '#8B5CF6', true),
--   ($USER_ID, 'Lazer', '#EC4899', false),
--   ($USER_ID, 'Vestuário', '#F97316', false),
--   ($USER_ID, 'Assinaturas', '#06B6D4', false),
--   ($USER_ID, 'Salário', '#22C55E', true),
--   ($USER_ID, 'Freelance', '#14B8A6', false);
