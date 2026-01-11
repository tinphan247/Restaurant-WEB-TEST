-- database/seeders/kitchen.seed.sql

-- Insert sample kitchens (users with role KITCHEN)
-- Note: Passwords are hashed, these are example hashes for 'password123'

INSERT INTO users (id, name, email, password, role, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440003', 'Chef Mike', 'kitchen1@example.com', '$2b$10$example.hash.for.password', 'KITCHEN', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('550e8400-e29b-41d4-a716-446655440004', 'Chef Lisa', 'kitchen2@example.com', '$2b$10$example.hash.for.password', 'KITCHEN', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);