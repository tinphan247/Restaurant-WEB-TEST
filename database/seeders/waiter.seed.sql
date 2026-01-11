-- database/seeders/waiter.seed.sql

-- Insert sample waiters (users with role WAITER)
-- Note: Passwords are hashed, these are example hashes for 'password123'

INSERT INTO users (id, name, email, password, role, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Waiter John', 'waiter1@example.com', '$2b$10$example.hash.for.password', 'WAITER', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('550e8400-e29b-41d4-a716-446655440002', 'Waiter Jane', 'waiter2@example.com', '$2b$10$example.hash.for.password', 'WAITER', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);