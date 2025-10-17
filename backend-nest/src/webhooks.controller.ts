import { Controller, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { OrdersService } from './orders.service';
import { config } from './config';

/**
 * Webhook receiver for SePay.
 * According to SePay docs, the body contains:
 * {
 *   id: number, gateway: string, transactionDate: string, accountNumber: string,
 *   code: string|null, content: string, transferType: 'in'|'out',
 *   transferAmount: number, accumulated: number, subAccount: string|null,
 *   referenceCode: string, description: string
 * }
 * - With API Key auth, header: Authorization: Apikey <YOUR_KEY>
 * - Success response should be JSON { success: true } with HTTP 200/201
 */
@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly orders: OrdersService) {}

  @Post('sepay')
  handle(@Req() req: Request, @Res() res: Response) {
    // Optional: simple API key check (if you configure API key auth in SePay)
    const auth = req.headers['authorization'] || '';
    if (config.sepayApiKey && auth !== `Apikey ${config.sepayApiKey}`) {
      return res.status(401).json({ success: false, message: 'Invalid API key' });
    }

    const payload = req.body as any;
    try {
      // Only process incoming credit transactions
      if (payload?.transferType !== 'in') {
        return res.status(200).json({ success: true, ignored: true });
      }
      const updated = this.orders.markPaidByWebhook(
        Number(payload?.id),
        Number(payload?.transferAmount || 0),
        String(payload?.content || payload?.description || '')
      );

      return res.status(201).json({
        success: true,
        matchedOrderId: updated?.id || null,
      });
    } catch (e) {
      return res.status(500).json({ success: false, message: 'Internal error' });
    }
  }
}
