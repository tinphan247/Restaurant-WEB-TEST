-- database/seeders/table.seed.sql

-- Insert sample tables

INSERT INTO tables (id, table_number, capacity, location, status, created_at, updated_at) VALUES
('660e8400-e29b-41d4-a716-446655440001', 1, 4, 'Main Area', 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('660e8400-e29b-41d4-a716-446655440002', 2, 4, 'Main Area', 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('660e8400-e29b-41d4-a716-446655440003', 3, 6, 'VIP Area', 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('660e8400-e29b-41d4-a716-446655440004', 4, 2, 'Bar Area', 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('660e8400-e29b-41d4-a716-446655440005', 5, 8, 'Private Room', 'active', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);