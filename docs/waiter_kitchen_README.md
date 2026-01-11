# Waiter Kitchen System Documentation

## Overview

The Restaurant-WEB system now supports two additional roles: **Waiter** and **Kitchen**. These roles work together with the existing Admin role to provide a complete restaurant management workflow.

### Roles and Permissions

- **Admin**: Full system access
  - Create/manage waiter accounts
  - Create/manage kitchen accounts
  - All existing admin features

- **Waiter**: Floor operations
  - View pending orders
  - Accept/reject orders
  - Send orders to kitchen
  - Receive real-time notifications

- **Kitchen**: Food preparation
  - View orders in kitchen
  - Update order status (Preparing → Ready)
  - Receive real-time order notifications

## Order Lifecycle

```
Customer Places Order
        ↓
   Order Status: PENDING
        ↓
Waiter Receives Notification
        ↓
Waiter Accepts/Rejects
        ↓ (if accepted)
   Order Status: ACCEPTED
        ↓
Waiter Sends to Kitchen
        ↓
   Order Status: IN_KITCHEN
        ↓
Kitchen Receives Notification
        ↓
Kitchen Sets PREPARING
        ↓
   Order Status: PREPARING
        ↓
Kitchen Sets READY
        ↓
   Order Status: READY
        ↓
Waiter Receives Notification
        ↓
Waiter Serves Customer
        ↓
   Order Status: SERVED
        ↓
   Order Status: COMPLETED
```

## API Endpoints

### Waiter API

- `GET /waiter/orders/pending` - Get all pending orders
- `POST /waiter/orders/:id/accept` - Accept an order
- `POST /waiter/orders/:id/reject` - Reject an order
- `POST /waiter/orders/:id/send-to-kitchen` - Send accepted order to kitchen

### Kitchen API

- `GET /kitchen/orders` - Get orders in kitchen (IN_KITCHEN, PREPARING, READY)
- `POST /kitchen/orders/:id/preparing` - Set order status to PREPARING
- `POST /kitchen/orders/:id/ready` - Set order status to READY

## WebSocket Events

### Waiter Namespace (`/waiter`)

- `newOrder` - Emitted when customer places new order
- `orderReady` - Emitted when kitchen marks order as ready

### Kitchen Namespace (`/kitchen`)

- `orderToKitchen` - Emitted when waiter sends order to kitchen

## Database Schema

### Updated Tables

#### orders
- Added `waiter_id` (UUID, nullable) - References users.id
- Added `kitchen_id` (UUID, nullable) - References users.id
- Changed `status` to enum: PENDING, ACCEPTED, REJECTED, IN_KITCHEN, PREPARING, READY, SERVED, COMPLETED

#### users
- Updated `role` enum: USER, ADMIN, WAITER, KITCHEN

#### tables
- Existing table for table management

## Frontend Features

### Waiter UI
- **Dashboard**: List of pending orders with real-time updates
- **Order Actions**: Accept/Reject/Send to Kitchen buttons
- **Status Indicators**: Color-coded status badges
- **Order Details**: Expandable order information

### Kitchen UI
- **Dashboard**: List of orders in preparation pipeline
- **Status Updates**: Preparing → Ready workflow
- **Priority Queue**: Orders sorted by time received

## Setup Instructions

### Backend Setup

1. Run database migrations:
```sql
-- Run in order:
-- 1. user.sql (updated)
-- 2. table.sql
-- 3. order.sql (updated)
-- 4. waiter.sql
-- 5. kitchen.sql
```

2. Run seeders:
```sql
-- Insert sample data
-- waiter.seed.sql
-- kitchen.seed.sql
-- table.seed.sql
```

3. Install dependencies and start server:
```bash
cd packages/backend
npm install
npm run start:dev
```

### Frontend Setup

1. Install dependencies:
```bash
cd packages/frontend
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Access URLs:
- Admin: `/admin` (role: ADMIN)
- Waiter: `/waiter` (role: WAITER)
- Kitchen: `/kitchen` (role: KITCHEN)

## Security

- JWT-based authentication
- Role-based access control (RBAC)
- API endpoints protected by role guards
- WebSocket connections authenticated

## Real-time Features

- **WebSocket Integration**: Socket.IO for real-time communication
- **Order Notifications**: Instant updates across waiter and kitchen interfaces
- **Status Synchronization**: Real-time status updates prevent conflicts

## UI/UX Considerations

- **Role-specific Interfaces**: Separate UIs prevent confusion
- **Responsive Design**: Works on tablets/desktops for restaurant use
- **Color-coded Status**: Visual indicators for order states
- **Loading States**: Proper feedback for all async operations

## Future Enhancements

- Order priority system
- Kitchen display system (KDS) integration
- Order timing analytics
- Customer notification system
- Multi-language support (i18n)