import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity, OrderStatus } from '../order/entities/order.entity';

@Injectable()
export class KitchenService {
  constructor(
    @InjectRepository(OrderEntity)
    private orderRepository: Repository<OrderEntity>,
  ) {}

  async getOrders() {
    return this.orderRepository.find({
      where: [
        { status: OrderStatus.IN_KITCHEN },
        { status: OrderStatus.PREPARING },
        { status: OrderStatus.READY },
      ],
      relations: ['items'],
      order: { created_at: 'DESC' },
    });
  }

  async setPreparing(orderId: string) {
    const order = await this.orderRepository.findOne({ where: { id: orderId } });
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status !== OrderStatus.IN_KITCHEN) {
      throw new BadRequestException('Order must be in kitchen first');
    }

    // In a real app, get kitchen from JWT token
    const kitchenId = 'current-kitchen-id'; // TODO: get from request.user

    await this.orderRepository.update(orderId, {
      status: OrderStatus.PREPARING,
      kitchen_id: kitchenId,
    });

    return { message: 'Order set to preparing' };
  }

  async setReady(orderId: string) {
    const order = await this.orderRepository.findOne({ where: { id: orderId } });
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status !== OrderStatus.PREPARING) {
      throw new BadRequestException('Order must be preparing first');
    }

    await this.orderRepository.update(orderId, {
      status: OrderStatus.READY,
    });

    return { message: 'Order set to ready' };
  }
}