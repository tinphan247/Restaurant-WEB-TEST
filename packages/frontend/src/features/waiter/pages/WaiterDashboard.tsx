import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { waiterApi } from '../services/waiterApi';
import { OrderCard } from '../components/OrderCard';

interface Order {
  id: string;
  table_id: number;
  status: string;
  total_amount: number;
  created_at: string;
  items: any[];
}

export const WaiterDashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    loadOrders();

    // Connect to WebSocket
    const newSocket = io('/waiter');
    setSocket(newSocket);

    newSocket.on('newOrder', (order: Order) => {
      setOrders(prev => [order, ...prev]);
    });

    newSocket.on('orderReady', ({ orderId }) => {
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? { ...order, status: 'READY' } : order
        )
      );
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const loadOrders = async () => {
    try {
      const data = await waiterApi.getPendingOrders();
      setOrders(data);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptOrder = async (orderId: string) => {
    try {
      await waiterApi.acceptOrder(orderId);
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? { ...order, status: 'ACCEPTED' } : order
        )
      );
    } catch (error) {
      console.error('Failed to accept order:', error);
    }
  };

  const handleRejectOrder = async (orderId: string) => {
    try {
      await waiterApi.rejectOrder(orderId);
      setOrders(prev => prev.filter(order => order.id !== orderId));
    } catch (error) {
      console.error('Failed to reject order:', error);
    }
  };

  const handleSendToKitchen = async (orderId: string) => {
    try {
      await waiterApi.sendToKitchen(orderId);
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? { ...order, status: 'IN_KITCHEN' } : order
        )
      );
    } catch (error) {
      console.error('Failed to send to kitchen:', error);
    }
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Waiter Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.map(order => (
          <OrderCard
            key={order.id}
            order={order}
            onAccept={handleAcceptOrder}
            onReject={handleRejectOrder}
            onSendToKitchen={handleSendToKitchen}
          />
        ))}
      </div>
      {orders.length === 0 && (
        <div className="text-center text-gray-500 mt-8">
          No pending orders
        </div>
      )}
    </div>
  );
};