import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { kitchenApi } from '../services/kitchenApi';
import { KitchenOrderCard } from '../components/KitchenOrderCard';

interface Order {
  id: string;
  table_id: number;
  status: string;
  total_amount: number;
  created_at: string;
  items: any[];
}

export const KitchenDashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    loadOrders();

    // Connect to WebSocket
    const newSocket = io('/kitchen');
    setSocket(newSocket);

    newSocket.on('orderToKitchen', (order: Order) => {
      setOrders(prev => [order, ...prev]);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const loadOrders = async () => {
    try {
      const data = await kitchenApi.getOrders();
      setOrders(data);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSetPreparing = async (orderId: string) => {
    try {
      await kitchenApi.setPreparing(orderId);
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? { ...order, status: 'PREPARING' } : order
        )
      );
    } catch (error) {
      console.error('Failed to set preparing:', error);
    }
  };

  const handleSetReady = async (orderId: string) => {
    try {
      await kitchenApi.setReady(orderId);
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? { ...order, status: 'READY' } : order
        )
      );
    } catch (error) {
      console.error('Failed to set ready:', error);
    }
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Kitchen Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.map(order => (
          <KitchenOrderCard
            key={order.id}
            order={order}
            onSetPreparing={handleSetPreparing}
            onSetReady={handleSetReady}
          />
        ))}
      </div>
      {orders.length === 0 && (
        <div className="text-center text-gray-500 mt-8">
          No orders in kitchen
        </div>
      )}
    </div>
  );
};