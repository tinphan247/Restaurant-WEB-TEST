-- Enable extensions (nếu chưa có)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create Enum for Order Status
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'order_status') THEN
        CREATE TYPE order_status AS ENUM (
            'PENDING',
            'ACCEPTED',
            'REJECTED',
            'IN_KITCHEN',
            'PREPARING',
            'READY',
            'SERVED',
            'COMPLETED'
        );
    END IF;
END $$;

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    table_id UUID NOT NULL,
    waiter_id UUID,
    kitchen_id UUID,

    status order_status NOT NULL DEFAULT 'PENDING',
    total_amount NUMERIC(12,2) NOT NULL DEFAULT 0,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT orders_table_id_fkey
        FOREIGN KEY (table_id) REFERENCES tables(id),

    CONSTRAINT orders_waiter_id_fkey
        FOREIGN KEY (waiter_id) REFERENCES users(id),

    CONSTRAINT orders_kitchen_id_fkey
        FOREIGN KEY (kitchen_id) REFERENCES users(id)
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    order_id UUID NOT NULL,
    menu_item_id UUID NOT NULL,

    quantity INT NOT NULL DEFAULT 1,
    price NUMERIC(12,2) NOT NULL,
    notes TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT order_items_order_id_fkey
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_orders_table_id ON orders(table_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
