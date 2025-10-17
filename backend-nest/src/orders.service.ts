import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Order } from './entities';

// In-memory store for demo. Replace with a real DB in production.
const orders = new Map<string, Order>();

@Injectable()
export class OrdersService {
  create(amount: number, description: string): Order {
    const id = uuidv4();
    const code = 'OD' + id.slice(0, 8).toUpperCase(); // simple code
    const order: Order = {
      id,
      amount,
      description,
      code,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };
    orders.set(id, order);
    return order;
  }

  list(): Order[] {
    return Array.from(orders.values()).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }

  get(id: string): Order | undefined {
    return orders.get(id);
  }

  markPaidByWebhook(txId: number, amount: number, content: string): Order | undefined {
    // naive matching: find first pending order where content contains code and amount matches
    const pending = Array.from(orders.values()).filter(o => o.status === 'PENDING');
    const match = pending.find(o => amount === o.amount && content?.toLowerCase()?.includes(o.code.toLowerCase()));
    if (match) {
      match.status = 'PAID';
      match.paidAt = new Date().toISOString();
      match.txId = txId;
      orders.set(match.id, match);
      return match;
    }
    return undefined;
  }
}
