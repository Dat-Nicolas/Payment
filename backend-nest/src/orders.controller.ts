import { Controller, Get, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { config } from './config';

@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  all() {
    return this.orders.list();
  }

  @Post()
  create(@Body() body: { amount: number; description?: string }) {
    const amount = Number(body?.amount || 0);
    if (!amount || amount < 1) {
      return { error: 'amount must be >= 1000' };
    }
    const order = this.orders.create(amount, body?.description || '');
    const qr = `https://qr.sepay.vn/img?acc=${encodeURIComponent(config.accountNo)}&bank=${encodeURIComponent(config.bankName)}&amount=${amount}&des=${encodeURIComponent(order.code)}`;
    return {
      order,
      payment: {
        bankName: config.bankName,
        accountNo: config.accountNo,
        qrImageUrl: qr,
        transferContent: order.code,
      },
    };
  }
}
